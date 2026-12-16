import { check, param } from 'express-validator';
import { validar } from '../utilidades/validar.js';

const reglaIdProducto = param('idProducto').isInt({ min: 1 }).withMessage('idProducto debe ser un entero positivo');
const reglaIdInsumo = param('idInsumo').isInt({ min: 1 }).withMessage('idInsumo debe ser un entero positivo');
const reglaCantidad = check('cantidad').isFloat({ gt: 0 }).withMessage('La cantidad debe ser un número mayor a 0').toFloat();

export const validarParamProducto = [reglaIdProducto, validar];
export const validarParamProductoInsumo = [reglaIdProducto, reglaIdInsumo, validar];

export const validarCrearProductoInsumo = [
    check('id_producto').isInt({ min: 1 }).withMessage('id_producto debe ser un entero positivo').toInt(),
    check('id_insumo').isInt({ min: 1 }).withMessage('id_insumo debe ser un entero positivo').toInt(),
    reglaCantidad,
    validar,
];

export const validarActualizarProductoInsumo = [reglaIdProducto, reglaIdInsumo, reglaCantidad, validar];