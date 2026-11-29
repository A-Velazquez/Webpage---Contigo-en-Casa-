
const express = require('express');
const mongoose = require('mongoose');

const CarePlan = require('../models/CarePlan');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

const ALLOWED_FIELDS = [
    'titulo',
    'descripcion',
    'categoria',
    'frecuencia',
    'estado'
];

const CATEGORIES = ['terapia', 'nutricion', 'cuidador'];
const STATUSES = ['activo', 'pausado', 'completado'];

// Todas las rutas de este router requieren una sesión válida.
router.use(requireAuth);

// Validar los datos recibidos sin aceptar campos adicionales.
function validatePlanData(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'El cuerpo de la solicitud no es válido.' };
    }

    const fields = Object.keys(body);

    if (fields.length === 0) {
        return { error: 'Debes proporcionar los datos del plan.' };
    }

    if (fields.some(field => !ALLOWED_FIELDS.includes(field))) {
        return {
            error: 'La solicitud contiene campos que no están permitidos.'
        };
    }

    const requiredFields = ['titulo', 'categoria', 'frecuencia'];

    

    const missingFields = requiredFields.filter(
        field => !Object.hasOwn(body, field)
    );

    if (missingFields.length > 0) {
        return {
            error: 'Debes proporcionar título, categoría y frecuencia.'
        };
    }

    const data = {};

    if (Object.hasOwn(body, 'titulo')) {
        if (typeof body.titulo !== 'string') {
            return { error: 'El título debe ser texto.' };
        }

        data.titulo = body.titulo.trim();

        if (data.titulo.length < 3 || data.titulo.length > 80) {
            return {
                error: 'El título debe tener entre 3 y 80 caracteres.'
            };
        }
    }

    if (Object.hasOwn(body, 'descripcion')) {
        if (typeof body.descripcion !== 'string') {
            return { error: 'La descripción debe ser texto.' };
        }

        data.descripcion = body.descripcion.trim();

        if (data.descripcion.length > 500) {
            return {
                error: 'La descripción no puede superar 500 caracteres.'
            };
        }
    }

    if (Object.hasOwn(body, 'categoria')) {
        if (
            typeof body.categoria !== 'string' ||
            !CATEGORIES.includes(body.categoria)
        ) {
            return { error: 'La categoría seleccionada no es válida.' };
        }

        data.categoria = body.categoria;
    }

    if (Object.hasOwn(body, 'frecuencia')) {
        if (typeof body.frecuencia !== 'string') {
            return { error: 'La frecuencia debe ser texto.' };
        }

        data.frecuencia = body.frecuencia.trim();

        if (
            data.frecuencia.length < 1 ||
            data.frecuencia.length > 80
        ) {
            return {
                error: 'La frecuencia debe tener entre 1 y 80 caracteres.'
            };
        }
    }

    if (Object.hasOwn(body, 'estado')) {
        if (
            typeof body.estado !== 'string' ||
            !STATUSES.includes(body.estado)
        ) {
            return { error: 'El estado seleccionado no es válido.' };
        }

        data.estado = body.estado;
    }

    return { data };
}

// GET /api/care-plans
// Consultar todos los planes del usuario autenticado.
router.get('/', async (req, res, next) => {
    try {
        const plans = await CarePlan.find({
            userId: req.user._id
        }).sort({ updatedAt: -1 }).lean();

        return res.json({ plans });
    } catch (error) {
        next(error);
    }
});

// GET /api/care-plans/:id
// Consultar un plan específico, siempre verificando su propietario.
router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del plan no es válido.'
            });
        }

        const plan = await CarePlan.findOne({
            _id: req.params.id,
            userId: req.user._id
        }).lean();

        if (!plan) {
            return res.status(404).json({
                message: 'No se encontró el plan solicitado.'
            });
        }

        return res.json({ plan });
    } catch (error) {
        next(error);
    }
});

// POST /api/care-plans
// Crear un plan nuevo.
router.post('/', async (req, res, next) => {
    try {
        const validation = validatePlanData(req.body);

        if (validation.error) {
            return res.status(400).json({
                message: validation.error
            });
        }

        const plan = new CarePlan({
            ...validation.data,
            userId: req.user._id
        });

        await plan.save();

        return res.status(201).json({
            message: 'Plan creado correctamente.',
            plan
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Los datos del plan no son válidos.'
            });
        }

        next(error);
    }
});

// PUT /api/care-plans/:id
// Actualizar un plan propio.
router.put('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del plan no es válido.'
            });
        }

        const validation = validatePlanData(req.body);

        if (validation.error) {
            return res.status(400).json({
                message: validation.error
            });
        }

        const plan = await CarePlan.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!plan) {
            return res.status(404).json({
                message: 'No se encontró el plan solicitado.'
            });
        }

        // Sólo se modifican los campos previamente validados.
        Object.assign(plan, validation.data);

        await plan.save();

        return res.json({
            message: 'Plan actualizado correctamente.',
            plan
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Los datos del plan no son válidos.'
            });
        }

        next(error);
    }
});

// DELETE /api/care-plans/:id
// Eliminar un plan propio.
router.delete('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'El identificador del plan no es válido.'
            });
        }

        const plan = await CarePlan.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!plan) {
            return res.status(404).json({
                message: 'No se encontró el plan solicitado.'
            });
        }

        return res.json({
            message: 'Plan eliminado correctamente.'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
