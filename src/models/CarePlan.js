
const mongoose = require('mongoose');

const carePlanSchema = new mongoose.Schema(
    {
        // Identificador del usuario dueño del plan.
        // Se asigna desde la sesión autenticada, nunca desde el frontend.
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'El propietario del plan es obligatorio']
        },

        titulo: {
            type: String,
            required: [true, 'El título es obligatorio'],
            trim: true,
            minlength: [3, 'El título debe tener al menos 3 caracteres'],
            maxlength: [80, 'El título no puede superar 80 caracteres']
        },

        descripcion: {
            type: String,
            trim: true,
            maxlength: [500, 'La descripción no puede superar 500 caracteres'],
            default: ''
        },

        categoria: {
            type: String,
            required: [true, 'La categoría es obligatoria'],
            enum: {
                values: ['terapia', 'nutricion', 'cuidador'],
                message: 'La categoría seleccionada no es válida'
            }
        },

        frecuencia: {
            type: String,
            required: [true, 'La frecuencia es obligatoria'],
            trim: true,
            maxlength: [80, 'La frecuencia no puede superar 80 caracteres']
        },

        estado: {
            type: String,
            enum: {
                values: ['activo', 'pausado', 'completado'],
                message: 'El estado seleccionado no es válido'
            },
            default: 'activo'
        }
    },
    {
        timestamps: true
    }
);

// Facilita consultar los planes de un usuario y ordenarlos por modificación.
carePlanSchema.index({ userId: 1, updatedAt: -1 });

module.exports = mongoose.model('CarePlan', carePlanSchema);
