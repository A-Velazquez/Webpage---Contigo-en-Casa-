const express = require('express');
const { rateLimit } = require('express-rate-limit');

const router = express.Router();

const consultaController = require('../controllers/consultaController');
const videotecaController = require('../controllers/videotecaController');

// Máximo 10 consultas al consultorio por IP cada 15 minutos.
const consultationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: 'Has alcanzado el límite de consultas. Inténtalo nuevamente en unos minutos.'
    }
});

// Consultorio virtual con protección de solicitudes.
router.post(
    '/consultas',
    consultationLimiter,
    consultaController.procesarConsultaIA
);

// Avisos públicos.
router.get('/avisos', consultaController.obtenerAvisos);

// Videoteca.
router.get('/videos', videotecaController.obtenerVideos);

module.exports = router;