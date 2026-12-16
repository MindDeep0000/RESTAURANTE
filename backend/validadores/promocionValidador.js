import { check } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId } from './personaValidador.js';

function fecha(campo) {
    return check(campo)
        .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage(`${campo} debe tener formato YYYY-MM-DD`)
        .bail()
        .isISO8601({ strict: true }).withMessage(`${campo} no es una fecha válida`);
}

const reglasPromocion = [
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 100 }).withMessage('El nombre admite máximo 100 caracteres'),
    check('descuento').isFloat({ min: 0, max: 100 }).withMessage('El descuento debe estar entre 0 y 100').toFloat(),
    check('condicion').optional({ values: 'falsy' }).trim()
        .isLength({ max: 255 }).withMessage('La condición admite máximo 255 caracteres'),
    fecha('fechaini'),
    fecha('fechafin'),
    check('fechafin').custom((valor, { req }) => {
        if (valor && req.check.fechaini && valor < req.check.fechaini) {
            throw new Error('fechafin no puede ser anterior a fechaini');
        }
        return true;
    }),
];

export const validarIdPromocion = [reglasId, validar];
export const validarCrearPromocion = [...reglasPromocion, validar];
export const validarActualizarPromocion = [reglasId, ...reglasPromocion, validar];