import { body, param } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId } from './personaValidador.js';

const FORMATO_FECHA_HORA = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2})?$/;

// Acepta 'YYYY-MM-DD HH:mm[:ss]' o 'YYYY-MM-DDTHH:mm[:ss]' (sin zona horaria) y lo normaliza
const reglaFechaHora = () => body('fecha_hora')
    .matches(FORMATO_FECHA_HORA).withMessage('fecha_hora debe tener formato YYYY-MM-DD HH:mm:ss')
    .bail()
    .isISO8601().withMessage('fecha_hora no es una fecha válida')
    .bail()
    .customSanitizer((valor) => {
        const texto = valor.replace('T', ' ');
        return texto.length === 16 ? `${texto}:00` : texto;
    });

const reglaFuturo = body('fecha_hora').custom((valor) => {
    if (new Date(valor.replace(' ', 'T')) <= new Date()) {
        throw new Error('La reserva debe ser para una fecha y hora futura');
    }
    return true;
});

const reglasReserva = [
    body('id_servicio').isInt({ min: 1 }).withMessage('id_servicio debe ser un entero positivo').toInt(),
    body('cant_personas').isInt({ min: 1, max: 500 }).withMessage('cant_personas debe ser un entero entre 1 y 500').toInt(),
    body('tipo').optional({ values: 'falsy' }).trim()
        .isLength({ max: 50 }).withMessage('El tipo admite máximo 50 caracteres'),
];

export const validarIdReserva = [reglasId, validar];

export const validarIdUsuarioReserva = [
    param('idUsuario').isInt({ min: 1 }).withMessage('idUsuario debe ser un entero positivo').toInt(),
    validar,
];

export const validarCrearReserva = [
    body('id_usuario').isInt({ min: 1 }).withMessage('id_usuario debe ser un entero positivo').toInt(),
    ...reglasReserva,
    reglaFechaHora(),
    reglaFuturo,
    validar,
];

export const validarActualizarReserva = [
    reglasId,
    ...reglasReserva,
    reglaFechaHora(),
    validar,
];