const express = require('express');
const { rateLimit } = require('express-rate-limit');
const User = require('../models/User');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();
const SESSION_COOKIE_NAME = 'cec.sid';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Demasiados intentos. Espera 15 minutos antes de intentarlo de nuevo.' }
});

const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Se alcanzó el límite de registros. Inténtalo más tarde.' }
});

function publicUser(user) {
    return {
        id: user._id.toString(),
        nombre: user.nombre,
        email: user.email,
        role: user.role,
        status: user.status
    };
}

function regenerateSession(req) {
    return new Promise((resolve, reject) => {
        req.session.regenerate((error) => {
            if (error) return reject(error);
            resolve();
        });
    });
}

function saveSession(req) {
    return new Promise((resolve, reject) => {
        req.session.save((error) => {
            if (error) return reject(error);
            resolve();
        });
    });
}

// Registro. Nunca se acepta role/status desde el body: la cuenta nace como user activa.
router.post('/register', registerLimiter, async (req, res, next) => {
    try {
        const nombre = typeof req.body.nombre === 'string' ? req.body.nombre.trim() : '';
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!nombre || !email || !password) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
        }

        if (nombre.length < 2 || nombre.length > 40) {
            return res.status(400).json({ message: 'El nombre debe tener entre 2 y 40 caracteres.' });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Ingresa un correo electrónico válido.' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres.' });
        }

        const existingUser = await User.findOne({ $or: [{ email }, { nombre }] });
        if (existingUser) {
            return res.status(409).json({ message: 'El correo o el nombre de usuario ya están registrados.' });
        }

        const newUser = new User({ nombre, email, password });
        await newUser.save();

        return res.status(201).json({
            message: 'Cuenta creada exitosamente. Ahora puedes iniciar sesión.',
            user: publicUser(newUser)
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'El correo o el nombre de usuario ya están registrados.' });
        }
        next(error);
    }
});

// Inicio de sesión con regeneración de ID para reducir el riesgo de session fixation.
router.post('/login', loginLimiter, async (req, res, next) => {
    try {
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!email || !password) {
            return res.status(400).json({ message: 'Correo y contraseña son obligatorios.' });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
        }

        if (user.status !== 'active') {
            return res.status(403).json({ message: 'Esta cuenta está deshabilitada. Contacta al administrador.' });
        }

        await regenerateSession(req);
        req.session.userId = user._id.toString();
        await saveSession(req);

        return res.json({
            message: 'Inicio de sesión exitoso.',
            user: publicUser(user)
        });
    } catch (error) {
        next(error);
    }
});

// Devuelve la identidad consultada desde el servidor, no desde localStorage.
router.get('/me', requireAuth, (req, res) => {
    res.json({ user: publicUser(req.user) });
});

// Cierra la sesión almacenada en MongoDB y elimina la cookie del navegador.
router.post('/logout', (req, res, next) => {
    if (!req.session) {
        return res.json({ message: 'La sesión ya estaba cerrada.' });
    }

    req.session.destroy((error) => {
        if (error) return next(error);

        res.clearCookie(SESSION_COOKIE_NAME, {
            httpOnly: true,
            secure: IS_PRODUCTION,
            sameSite: 'lax',
            path: '/'
        });

        return res.json({ message: 'Sesión cerrada correctamente.' });
    });
});

module.exports = router;
