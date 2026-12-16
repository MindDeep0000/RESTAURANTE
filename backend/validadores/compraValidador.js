import { body } from 'express-validator';
import { validar } from '../utilidades/validar.js';
import { reglasId } from './personaValidador.js';

const FORMATO_FECHA_HORA = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2})?$/;

// Fecha y hora opcional: acepta 'YYYY-MM-DD HH:mm[:ss]' o con 'T', y la deja como 'YYYY-MM-DD HH:mm:ss'
function fechaHoraOpcional(campo) {
    return body(campo).optional({ values: 'falsy' })
        .matches(FORMATO_FECHA_HORA).withMessage(`${campo} debe tener formato YYYY-MM-DD HH:mm:ss`)
        .bail()
        .isISO8601().withMessage(`${campo} no es una fecha válida`)
        .bail()
        .customSanitizer((valor) => {
            const texto = valor.replace('T', ' ');
            return texto.length === 16 ? `${texto}:00` : texto;
        });
}

// Reglas de los datos de la compra (modalidad y entrega)
const reglasCompra = [
    body('modalidad').trim().toLowerCase()
        .isIn(['presencial', 'delivery']).withMessage("La modalidad debe ser 'presencial' o 'delivery'"),
    body('id_empleado').if(body('modalidad').equals('delivery'))
        .isInt({ min: 1 }).withMessage('id_empleado es obligatorio en compras delivery').toInt(),
    body('direccion').if(body('modalidad').equals('delivery'))
        .trim().notEmpty().withMessage('La dirección es obligatoria en compras delivery')
        .isLength({ max: 255 }).withMessage('La dirección admite máximo 255 caracteres'),
    fechaHoraOpcional('hsalida'),
    fechaHoraOpcional('hentrega'),
    body('hentrega').custom((valor, { req }) => {
        if (valor && req.body.hsalida && valor < req.body.hsalida) {
            throw new Error('hentrega no puede ser anterior a hsalida');
        }
        return true;
    }),
];

export const validarIdCompra = [reglasId, validar];

export const validarCrearCompra = [
    body('id_usuario').isInt({ min: 1 }).withMessage('id_usuario debe ser un entero positivo').toInt(),
    ...reglasCompra,
    validar,
];

export const validarActualizarCompra = [
    reglasId,
    ...reglasCompra,
    validar,
];