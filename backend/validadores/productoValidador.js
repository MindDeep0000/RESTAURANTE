import { check, param } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId } from './personaValidador.js';

const reglasProducto = [
    check('id_categoria').isInt({ min: 1 }).withMessage('id_categoria debe ser un entero positivo').toInt(),
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 100 }).withMessage('El nombre admite máximo 100 caracteres'),
    check('descripcion').optional({ values: 'falsy' }).trim()
        .isLength({ max: 1000 }).withMessage('La descripción admite máximo 1000 caracteres'),
    check('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número mayor o igual a 0').toFloat(),
];
export const validarIdCategoria = [
    param('id_categoria').isInt({ min: 1 }).withMessage('idCategoria debe ser un entero positivo'),
    validar,
];
export const validarIdProducto = [reglasId, validar];
export const validarCrearProducto = [...reglasProducto, validar];
export const validarActualizarProducto = [reglasId, ...reglasProducto, validar];