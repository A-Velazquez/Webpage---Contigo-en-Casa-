/**
 * Promueve una cuenta existente al rol de administrador.
 *
 * Uso:
 *   PROMOTE_ADMIN_CONFIRM=YES node src/scripts/promote-admin.js correo@ejemplo.com
 *
 * Reglas:
 * - La cuenta debe existir (primero se registra normalmente desde /cuenta).
 * - Solo se permite crear el primer administrador activo. Si ya existe otro,
 *   el script se detiene para evitar otorgar permisos por accidente.
 */

const mongoose = require('mongoose');
const { cargarEnv } = require('../config');
const User = require('../models/User');

cargarEnv();

const CONFIRMATION = 'YES';

async function main() {
    if (process.env.PROMOTE_ADMIN_CONFIRM !== CONFIRMATION) {
        console.error(
            'Operación cancelada. Confirma con: PROMOTE_ADMIN_CONFIRM=YES node src/scripts/promote-admin.js CORREO'
        );
        process.exitCode = 1;
        return;
    }

    const email = (process.argv[2] || '').trim().toLowerCase();

    if (!email) {
        console.error('Falta el correo. Uso: node src/scripts/promote-admin.js CORREO');
        process.exitCode = 1;
        return;
    }

    if (!process.env.MONGODB_URI) {
        console.error('Falta MONGODB_URI en .env o en las variables de entorno.');
        process.exitCode = 1;
        return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conexión a MongoDB establecida.');

    try {
        const user = await User.findOne({ email });

        if (!user) {
            console.error(
                `No existe una cuenta con el correo ${email}. Regístrala primero desde /cuenta.`
            );
            process.exitCode = 1;
            return;
        }

        if (user.role === 'admin' && user.status === 'active') {
            console.log(`La cuenta ${email} ya es administrador activo. No se hicieron cambios.`);
            return;
        }

        const activeAdmins = await User.countDocuments({
            role: 'admin',
            status: 'active'
        });

        if (activeAdmins > 0) {
            console.error(
                'Ya existe un administrador activo. Este procedimiento solo permite crear el primero.'
            );
            process.exitCode = 1;
            return;
        }

        user.role = 'admin';
        user.status = 'active';
        await user.save();

        console.log(`Cuenta promovida a administrador: ${user.email}`);
        console.log('Vuelve a iniciar sesión y actualiza la página para ver "Administración".');
    } finally {
        await mongoose.disconnect();
    }
}

main().catch((error) => {
    console.error('No fue posible promover la cuenta:', error.message);
    process.exit(1);
});
