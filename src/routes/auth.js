const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Registro de un nuevo usuario
router.post('/register', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres.' });
        }

        const existingEmail = await User.findOne({ email: email.toLowerCase().trim() });
        if (existingEmail) {
            return res.status(400).json({ message: 'Ya existe una cuenta con ese correo electrónico.' });
        }

        const existingName = await User.findOne({ nombre: nombre.trim() });
        if (existingName) {
            return res.status(400).json({ message: 'Ese nombre de usuario ya está en uso.' });
        }

        const newUser = new User({
            nombre: nombre.trim(),
            email: email.toLowerCase().trim(),
            password
        });

        await newUser.save();

        res.status(201).json({
            message: 'Cuenta creada exitosamente.',
            user: {
                id: newUser._id,
                nombre: newUser.nombre,
                email: newUser.email
            }
        });
    } catch (error) {
        console.error('Error al registrar el usuario:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'El correo o el nombre de usuario ya están registrados.' });
        }
        res.status(500).json({ message: 'Error interno del servidor al crear la cuenta.' });
    }
});

// Inicio de sesión
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Correo y contraseña son obligatorios.' });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
        }

        res.json({
            message: 'Inicio de sesión exitoso.',
            user: {
                id: user._id,
                nombre: user.nombre,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        res.status(500).json({ message: 'Error interno del servidor al iniciar sesión.' });
    }
});

module.exports = router;
