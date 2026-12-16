import { check, param } from 'express-validator';
import { validar } from '../utilidades/Validar.js';

const reglaIdProducto = param('idProducto').isInt({ min: 1 }).withMessage('idProducto debe ser un entero positivo');
const reglaIdPromocion = param('idPromocion').isInt({ min: 1 }).withMessage('idPromocion debe ser un entero positivo');

export const validarParamProducto = [reglaIdProducto, validar];
export const validarParamProductoPromocion = [reglaIdProducto, reglaIdPromocion, validar];

export const validarCrearProductoPromocion = [
    check('id_producto').isInt({ min: 1 }).withMessage('id_producto debe ser un entero positivo').toInt(),
    check('id_promocion').isInt({ min: 1 }).withMessage('id_promocion debe ser un entero positivo').toInt(),
    validar,
];