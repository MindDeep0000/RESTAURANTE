import { check } from 'express-validator';
import { validar } from '../utilidades/validar.js';
import { reglasId } from './personaValidador.js';

const reglasInsumo = [
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 100 }).withMessage('El nombre admite máximo 100 caracteres'),
    check('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número mayor o igual a 0').toFloat(),
    check('stock').optional({ values: 'null' })
        .isFloat({ min: 0 }).withMessage('El stock debe ser un número mayor o igual a 0').toFloat(),
];

export const validarIdInsumo = [reglasId, validar];
export const validarCrearInsumo = [...reglasInsumo, validar];
export const validarActualizarInsumo = [reglasId, ...reglasInsumo, validar];