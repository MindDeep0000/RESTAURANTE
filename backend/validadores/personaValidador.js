import { body, param } from 'express-validator';

export const reglasId = param('id')
    .isInt({ min: 1 }).withMessage('El id debe ser un entero positivo')
    .toInt();

// Datos de PERSONA (comunes a usuarios y empleados)
export const reglasPersona = [
    body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 60 }).withMessage('El nombre admite máximo 60 caracteres'),
    body('paterno').optional({ values: 'falsy' }).trim()
        .isLength({ max: 60 }).withMessage('El apellido paterno admite máximo 60 caracteres'),
    body('materno').optional({ values: 'falsy' }).trim()
        .isLength({ max: 60 }).withMessage('El apellido materno admite máximo 60 caracteres'),
    body('fnacimiento').optional({ values: 'falsy' })
        .isISO8601().withMessage('La fecha de nacimiento debe tener formato YYYY-MM-DD'),
    body('direccion').optional({ values: 'falsy' }).trim()
        .isLength({ max: 255 }).withMessage('La dirección admite máximo 255 caracteres'),
    body('telefono').optional({ values: 'falsy' })
        .matches(/^[0-9+\-\s]{6,20}$/).withMessage('El teléfono no es válido'),
    body('correo').optional({ values: 'falsy' }).trim()
        .isEmail().withMessage('El correo no es válido')
        .isLength({ max: 120 }).withMessage('El correo admite máximo 120 caracteres')
        .toLowerCase(),
];
