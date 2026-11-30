require('dotenv').config();
const Notice = require('../models/Notice');

exports.procesarConsultaIA = async (req, res) => {
    try {
        // Comprobar que el cuerpo sea un objeto válido.
        const body =
            req.body && typeof req.body === 'object' && !Array.isArray(req.body)
                ? req.body
                : {};

        const allowedFields = ['nombre', 'categoria', 'descripcion'];

        if (Object.keys(body).some(field => !allowedFields.includes(field))) {
            return res.status(400).json({
                error: 'La solicitud contiene campos no permitidos.'
            });
        }

        const nombre =
            typeof body.nombre === 'string' ? body.nombre.trim() : '';

        const categoria =
            typeof body.categoria === 'string' ? body.categoria : '';

        const descripcion =
            typeof body.descripcion === 'string'
                ? body.descripcion.trim()
                : '';

        const categoriasPermitidas = [
            'rehabilitacion',
            'nutricion',
            'psicologia'
        ];

        // Validaciones de entrada.
        if (!nombre || !categoria || !descripcion) {
            return res.status(400).json({
                error: 'Todos los campos son obligatorios.'
            });
        }

        if (nombre.length < 2 || nombre.length > 60) {
            return res.status(400).json({
                error: 'El nombre debe tener entre 2 y 60 caracteres.'
            });
        }

        if (!categoriasPermitidas.includes(categoria)) {
            return res.status(400).json({
                error: 'La categoría seleccionada no es válida.'
            });
        }

        if (descripcion.length < 5 || descripcion.length > 1200) {
            return res.status(400).json({
                error: 'La descripción debe tener entre 5 y 1200 caracteres.'
            });
        }

        // Comprobar que la clave de Gemini esté configurada.
        const apiKey = process.env.AI_API_KEY;

        if (!apiKey) {
            console.error('Falta AI_API_KEY en las variables de entorno.');

            return res.status(503).json({
                error: 'El consultorio virtual no está disponible temporalmente.'
            });
        }

        const systemInstruction =
            "Eres un asistente virtual empático del programa 'Contigo en Casa' de INADEJ en Arandas, Jalisco. Atiendes a personas con problemas de movilidad y adultos mayores. Das orientaciones generales, breves, prácticas y seguras. Recuerda que tu respuesta no sustituye una consulta médica. No proporciones diagnósticos ni prescribas medicamentos.";

        const mensajeUsuario =
            `Hola, mi nombre es ${nombre}. Mi consulta es de la categoría '${categoria}'. Mi duda o problema es: "${descripcion}".`;

        const geminiEndpoint =
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`;

        let apiResponse;

        try {
            apiResponse = await fetch(geminiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{ text: systemInstruction }]
                    },
                    contents: [{
                        parts: [{ text: mensajeUsuario }]
                    }]
                }),
                signal: AbortSignal.timeout(20000)
            });
        } catch (error) {
            console.error(
                'No fue posible conectar con Gemini:',
                error.message
            );

            return res.status(503).json({
                error: 'El servicio de orientación no está disponible temporalmente. Inténtalo más tarde.'
            });
        }

        if (!apiResponse.ok) {
            console.error(
                'Gemini respondió con el estado:',
                apiResponse.status
            );

            return res.status(502).json({
                error: 'No fue posible obtener una respuesta del servicio de orientación.'
            });
        }

        const data = await apiResponse.json();

        const respuestaIA =
            data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || '')
                .join('')
                .trim();

        if (!respuestaIA) {
            console.error('Gemini no devolvió contenido válido.');

            return res.status(502).json({
                error: 'No se recibió una respuesta válida. Inténtalo nuevamente.'
            });
        }

        return res.status(200).json({
            exito: true,
            mensaje: 'Consulta procesada correctamente con Gemini IA.',
            respuestaIA
        });

    } catch (error) {
        console.error('Error al procesar la consulta:', error);

        return res.status(500).json({
            error: 'Ocurrió un error interno al procesar la consulta.'
        });
    }
};



exports.obtenerAvisos = async (req, res) => {
    try {
        // Primero buscamos avisos publicados por los administradores.
        const notices = await Notice.find({ activo: true })
            .sort({ updatedAt: -1 })
            .limit(5)
            .lean();

        if (notices.length > 0) {
            return res.status(200).json(
                notices.map(notice => ({
                    id: notice._id.toString(),
                    categoria: notice.categoria,
                    titulo: notice.titulo,
                    mensaje: notice.mensaje
                }))
            );
        }

        // Si no hay avisos publicados, conservamos el consejo dinámico de Gemini.
        const apiKey = process.env.AI_API_KEY;

        if (!apiKey) {
            throw new Error('No hay API Key configurada.');
        }

        const geminiEndpoint =
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`;

        const promptTip =
            'Actúa como un especialista médico dando un consejo de bienestar personal breve, de no más de dos líneas.';

        const apiResponse = await fetch(geminiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: promptTip }]
                }]
            })
        });

        if (!apiResponse.ok) {
            throw new Error('Error en la respuesta de Gemini.');
        }

        const data = await apiResponse.json();
        const textoGenerado =
            data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!textoGenerado) {
            throw new Error('Gemini no devolvió un consejo válido.');
        }

        return res.status(200).json([
            {
                id: 1,
                categoria: 'Consejo del Día',
                titulo: 'Recomendación Médica',
                mensaje: textoGenerado.trim()
            }
        ]);

    } catch (error) {
        console.error('Error al obtener avisos:', error.message);

        // Si falla la base de datos o Gemini, mostramos un aviso de respaldo.
        return res.status(200).json([
            {
                id: 1,
                categoria: 'Rehabilitación',
                titulo: 'Tip de Movilización',
                mensaje: 'Cambie de postura al paciente encamado frecuentemente para cuidar su piel y salud.'
            }
        ]);
    }
};
