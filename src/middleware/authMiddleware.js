const User = require('../models/User');

/** Exige una sesión válida y carga el usuario desde MongoDB en cada solicitud. */
async function requireAuth(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({ message: 'Debes iniciar sesión para continuar.' });
    }

    try {
        const user = await User.findById(req.session.userId).select('-password');

        if (!user || user.status !== 'active') {
            req.session.destroy(() => {});
            return res.status(401).json({ message: 'La sesión ya no es válida. Inicia sesión nuevamente.' });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
}

/** Permite restringir una ruta a uno o varios roles. Usar después de requireAuth. */
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Debes iniciar sesión para continuar.' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'No tienes permisos para realizar esta acción.' });
        }

        next();
    };
}

module.exports = { requireAuth, requireRole };
