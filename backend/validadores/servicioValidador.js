import { body } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId } from './personaValidador.js';

const reglasServicio = [
    body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 100 }).withMessage('El nombre admite máximo 100 caracteres'),
    body('descripcion').optional({ values: 'falsy' }).trim()
        .isLength({ max: 1000 }).withMessage('La descripción admite máximo 1000 caracteres'),
];

export const validarIdServicio = [reglasId, validar];
export const validarCrearServicio = [...reglasServicio, validar];
export const validarActualizarServicio = [reglasId, ...reglasServicio, validar];