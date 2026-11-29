
const express = require('express');
const mongoose = require('mongoose');

const User = require('../models/User');
const Notice = require('../models/Notice');

const {
    requireAuth,
    requireRole
} = require('../middleware/authMiddleware');

const router = express.Router();

const NOTICE_CATEGORIES = [
    'general',
    'rehabilitacion',
    'nutricion',
    'bienestar',
    'actividades'
];

// Ninguna ruta de este archivo puede utilizarse sin ser administrador.
router.use(requireAuth, requireRole('admin'));

// Validación de los datos de un aviso.
function validateNotice(body, isUpdate = false) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Los datos del aviso no son válidos.' };
    }

    const allowedFields = ['titulo', 'mensaje', 'categoria', 'activo'];
    const fields = Object.keys(body);

    if (fields.length === 0) {
        return { error: 'Debes proporcionar los datos del aviso.' };
    }

    if (fields.some(field => !allowedFields.includes(field))) {
        return { error: 'El aviso contiene campos no permitidos.' };
    }

    if (!isUpdate) {
        const required = ['titulo', 'mensaje', 'categoria'];

        if (required.some(field => !Object.hasOwn(body, field))) {
            return {
                error: 'Título, mensaje y categoría son obligatorios.'
            };
        }
    }

    const data = {};

    if (Object.hasOwn(body, 'titulo')) {
        if (typeof body.titulo !== 'string') {
            return { error: 'El título debe ser texto.' };
        }

        data.titulo = body.titulo.trim();

        if (data.titulo.length < 3 || data.titulo.length > 100) {
            return {
                error: 'El título debe tener entre 3 y 100 caracteres.'
            };
        }
    }

    if (Object.hasOwn(body, 'mensaje')) {
        if (typeof body.mensaje !== 'string') {
            return { error: 'El mensaje debe ser texto.' };
        }

        data.mensaje = body.mensaje.trim();

        if (data.mensaje.length < 5 || data.mensaje.length > 600) {
            return {
                error: 'El mensaje debe tener entre 5 y 600 caracteres.'
            };
        }
    }

    if (Object.hasOwn(body, 'categoria')) {
        if (
            typeof body.categoria !== 'string' ||
            !NOTICE_CATEGORIES.includes(body.categoria)
        ) {
            return { error: 'La categoría seleccionada no es válida.' };
        }

        data.categoria = body.categoria;
    }

    if (Object.hasOwn(body, 'activo')) {
        if (typeof body.activo !== 'boolean') {
            return { error: 'El estado del aviso no es válido.' };
        }

        data.activo = body.activo;
    }

    return { data };
}


// Gestion de avisos

// GET /api/admin/notices
// Consultar todos los avisos, incluidos los inactivos.
router.get('/notices', async (req, res, next) => {
    try {
        const notices = await Notice.find()
            .sort({ updatedAt: -1 })
            .lean();

        return res.json({ notices });
    } catch (error) {
        next(error);
    }
});


// POST /api/admin/notices
// Crear un aviso.
router.post('/notices', async (req, res, next) => {
    try {
        const validation = validateNotice(req.body);

        if (validation.error) {
            return res.status(400).json({
                message: validation.error
            });
        }

        const notice = new Notice({
            ...validation.data,
            createdBy: req.user._id
        });

        await notice.save();

        return res.status(201).json({
            message: 'Aviso creado correctamente.',
            notice
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Los datos del aviso no son válidos.'
            });
        }

        next(error);
    }
});


// PATCH /api/admin/notices/:id
// Editar un aviso.
router.patch('/notices/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del aviso no es válido.'
            });
        }

        const validation = validateNotice(req.body, true);

        if (validation.error) {
            return res.status(400).json({
                message: validation.error
            });
        }

        const notice = await Notice.findById(req.params.id);

        if (!notice) {
            return res.status(404).json({
                message: 'No se encontró el aviso.'
            });
        }

        Object.assign(notice, validation.data);
        await notice.save();

        return res.json({
            message: 'Aviso actualizado correctamente.',
            notice
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Los datos del aviso no son válidos.'
            });
        }

        next(error);
    }
});


// DELETE /api/admin/notices/:id
// Eliminar un aviso.
router.delete('/notices/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del aviso no es válido.'
            });
        }

        const notice = await Notice.findByIdAndDelete(req.params.id);

        if (!notice) {
            return res.status(404).json({
                message: 'No se encontró el aviso.'
            });
        }

        return res.json({
            message: 'Aviso eliminado correctamente.'
        });
    } catch (error) {
        next(error);
    }
});


// Gestion de uusairos

// GET /api/admin/users
// Consultar las cuentas sin exponer contraseñas.
router.get('/users', async (req, res, next) => {
    try {
        const users = await User.find()
            .select('nombre email role status createdAt')
            .sort({ createdAt: -1 })
            .limit(200)
            .lean();

        return res.json({
            users: users.map(user => ({
                id: user._id.toString(),
                nombre: user.nombre,
                email: user.email,
                role: user.role,
                status: user.status,
                createdAt: user.createdAt
            }))
        });
    } catch (error) {
        next(error);
    }
});


// PATCH /api/admin/users/:id/status
// Activar o deshabilitar una cuenta.
router.patch('/users/:id/status', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del usuario no es válido.'
            });
        }

        const { status } = req.body || {};

        if (!['active', 'disabled'].includes(status)) {
            return res.status(400).json({
                message: 'El estado debe ser active o disabled.'
            });
        }

        // El administrador no puede deshabilitar su propia cuenta.
        if (req.params.id === req.user._id.toString() && status === 'disabled') {
            return res.status(400).json({
                message: 'No puedes deshabilitar tu propia cuenta.'
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'No se encontró el usuario.'
            });
        }

        // Nunca permitimos deshabilitar al último administrador activo.
        if (
            user.role === 'admin' &&
            user.status === 'active' &&
            status === 'disabled'
        ) {
            const activeAdmins = await User.countDocuments({
                role: 'admin',
                status: 'active'
            });

            if (activeAdmins <= 1) {
                return res.status(409).json({
                    message: 'No puedes deshabilitar al último administrador activo.'
                });
            }
        }

        user.status = status;
        await user.save();

        return res.json({
            message: status === 'active'
                ? 'Cuenta activada correctamente.'
                : 'Cuenta deshabilitada correctamente.',
            user: {
                id: user._id.toString(),
                nombre: user.nombre,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
