
const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: [true, 'El título es obligatorio'],
            trim: true,
            minlength: [3, 'El título debe tener al menos 3 caracteres'],
            maxlength: [100, 'El título no puede superar 100 caracteres']
        },

        mensaje: {
            type: String,
            required: [true, 'El mensaje es obligatorio'],
            trim: true,
            minlength: [5, 'El mensaje debe tener al menos 5 caracteres'],
            maxlength: [600, 'El mensaje no puede superar 600 caracteres']
        },

        categoria: {
            type: String,
            required: [true, 'La categoría es obligatoria'],
            enum: {
                values: [
                    'general',
                    'rehabilitacion',
                    'nutricion',
                    'bienestar',
                    'actividades'
                ],
                message: 'La categoría seleccionada no es válida'
            }
        },

        // Permite ocultar un aviso sin eliminarlo.
        activo: {
            type: Boolean,
            default: true
        },

        // Identificador del administrador que publicó el aviso.
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

noticeSchema.index({ activo: 1, updatedAt: -1 });

module.exports = mongoose.model('Notice', noticeSchema);
