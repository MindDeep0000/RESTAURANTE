import { body, param } from 'express-validator';
import { validar } from '../utilidades/Validar.js';

const reglaIdCompra = param('id_compra').isInt({ min: 1 }).withMessage('idCompra debe ser un entero positivo');
const reglaIdProducto = param('id_producto').isInt({ min: 1 }).withMessage('idProducto debe ser un entero positivo');
const reglaCantidad = body('cantidad').isInt({ min: 1 }).withMessage('La cantidad debe ser un entero mayor a 0').toInt();

export const validarParamCompra = [reglaIdCompra, validar];
export const validarParamDetalleCompra = [reglaIdCompra, reglaIdProducto, validar];

export const validarCrearDetalleCompra = [
    body('id_compra').isInt({ min: 1 }).withMessage('id_compra debe ser un entero positivo').toInt(),
    body('id_producto').isInt({ min: 1 }).withMessage('id_producto debe ser un entero positivo').toInt(),
    reglaCantidad,
    validar,
];

export const validarActualizarDetalleCompra = [reglaIdCompra, reglaIdProducto, reglaCantidad, validar];