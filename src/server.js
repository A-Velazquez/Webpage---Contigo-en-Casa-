const express = require('express');
const cors = require('cors');
const path = require('path');
const { cargarEnv } = require('./config');
const apiRoutes = require('./routes/api');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');

// Cargamos el archivo .env (si existe) antes de todo
cargarEnv();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Necesario para procesar datos de formularios del frontend

// API rest route, to be defined
app.use('/api', apiRoutes);

// Sirvimos las páginas del proyecto (public/index.html, public/videoteca.html, etc.)
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/', (req, res) => {
    res.json({ 
        estado: "Activo", 
        mensaje: "API REST de INADEJ - Contigo en Casa funcionando correctamente" 
    });
});

// Rutas de autenticación
app.use('/auth', authRoutes);

async function iniciarServidor() {
    if (!process.env.MONGODB_URI) {
        console.error('Falta MONGODB_URI en .env o en el entorno. No se puede iniciar el servidor.');
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conexión a la base de datos MongoDB establecida correctamente');
    } catch (error) {
        console.error('Error al conectar a la base de datos MongoDB:', error);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
    });
}

iniciarServidor();
