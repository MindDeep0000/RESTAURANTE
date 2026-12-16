import { check, param } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId } from './personaValidador.js';

const reglasEntrada = [
    check('fecha')
        .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('La fecha debe tener formato YYYY-MM-DD')
        .bail()
        .isISO8601({ strict: true }).withMessage('La fecha no es válida'),
    check('cantidad').isFloat({ gt: 0 }).withMessage('La cantidad debe ser un número mayor a 0').toFloat(),
];

export const validarIdEntrada = [reglasId, validar];

export const validarIdInsumoEntrada = [
    param('idInsumo').isInt({ min: 1 }).withMessage('idInsumo debe ser un entero positivo'),
    validar,
];

export const validarCrearEntrada = [
    check('id_insumo').isInt({ min: 1 }).withMessage('id_insumo debe ser un entero positivo').toInt(),
    ...reglasEntrada,
    validar,
];

export const validarActualizarEntrada = [reglasId, ...reglasEntrada, validar];