const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const path = require('path');
const mongoose = require('mongoose');

const { cargarEnv } = require('./config');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const carePlanRoutes = require('./routes/CarePlans');
const adminRoutes = require('./routes/admin');

// Carga .env local si existe. En Render se usan las variables del entorno.
cargarEnv();

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const SESSION_COOKIE_NAME = 'cec.sid';
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const allowedOrigins = new Set(
    (process.env.FRONTEND_ORIGINS || 'http://localhost:3001')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
);

// Render termina HTTPS delante de Express; confiamos en su primer proxy.
if (IS_PRODUCTION) {
    app.set('trust proxy', 1);
}

// Helmet activa cabeceras de seguridad. Se desactiva CSP por ahora para no
// romper los recursos inline y estilos del frontend antiguo que sigue en public/.
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(cors({
    origin(origin, callback) {
        // Las herramientas servidor-servidor y algunas pruebas no envían Origin.
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
    maxAge: 600
}));

// Defensa adicional frente a solicitudes de escritura iniciadas desde otros
// sitios. La comprobación de autorización real siempre se hace en el backend.
app.use((req, res, next) => {
    const methodsThatChangeData = ['POST', 'PUT', 'PATCH', 'DELETE'];
    const origin = req.get('origin');

    if (
        methodsThatChangeData.includes(req.method) &&
        origin &&
        !allowedOrigins.has(origin)
    ) {
        return res.status(403).json({
            message: 'El origen de la solicitud no está autorizado.'
        });
    }

    next();
});

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

async function iniciarServidor() {
    if (!process.env.MONGODB_URI) {
        console.error('Falta MONGODB_URI en las variables de entorno.');
        process.exit(1);
    }

    if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
        console.error('SESSION_SECRET debe existir y tener al menos 32 caracteres.');
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conexión a MongoDB establecida correctamente.');

        // Guardamos las sesiones en MongoDB, no en la memoria del proceso.
        const sessionStore = MongoStore.create({
            clientPromise: Promise.resolve(mongoose.connection.getClient()),
            collectionName: 'sessions',
            ttl: SESSION_DURATION_MS / 1000
        });

        app.use(session({
            name: SESSION_COOKIE_NAME,
            secret: process.env.SESSION_SECRET,
            store: sessionStore,
            resave: false,
            saveUninitialized: false,
            rolling: true,
            cookie: {
                httpOnly: true,
                secure: IS_PRODUCTION,
                sameSite: 'lax',
                maxAge: SESSION_DURATION_MS,
                path: '/'
            }
        }));

        // Planes privados de cada usuario.
        app.use('/api/care-plans', carePlanRoutes);

        // Administración: avisos y cuentas.
        app.use('/api/admin', adminRoutes);

        // Rutas generales.
        app.use('/api', apiRoutes);

        // Autenticacion
        app.use('/auth', authRoutes);


        // Se conserva el frontend original servido desde public/.
        app.use(express.static(path.join(__dirname, '..', 'public')));

        app.get('/', (req, res) => {
            res.json({
                estado: 'Activo',
                mensaje: 'API REST de INADEJ - Contigo en Casa funcionando correctamente'
            });
        });

        // Manejador centralizado de errores: no expone detalles internos al cliente.
        app.use((error, req, res, next) => {
            console.error('Error no controlado:', error);

            if (res.headersSent) {
                return next(error);
            }

            const status = Number.isInteger(error.status) ? error.status : 500;
            const message = status >= 500
                ? 'Error interno del servidor.'
                : (error.message || 'No fue posible procesar la solicitud.');

            res.status(status).json({ message });
        });

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}.`);
        });
    } catch (error) {
        console.error('No fue posible iniciar el servidor:', error);
        process.exit(1);
    }
}

iniciarServidor();
