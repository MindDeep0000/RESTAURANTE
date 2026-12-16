import { check } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId, reglasPersona } from './personaValidador.js';

const reglasEmpleado = [
    check('sueldo')
        .isInt({ min: 0 }).withMessage('El sueldo debe ser un número mayor o igual a 0')
        .toFloat()
];

export const validarIdEmpleado = [reglasId, validar];

export const validarCrearEmpleado = [
    ...reglasPersona,
    ...reglasEmpleado,
    validar,
];

export const validarActualizarEmpleado = [
    reglasId,
    ...reglasPersona,
    ...reglasEmpleado,
    validar,
];
