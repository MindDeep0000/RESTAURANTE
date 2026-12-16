import { Router } from 'express';
import {
    listarProductoPromociones,
    listarPromocionesPorProducto,
    obtenerProductoPromocion,
    crearProductoPromocion,
    eliminarProductoPromocion,
} from '../controladores/productoPromocionControlador.js';
import {
    validarParamProducto,
    validarParamProductoPromocion,
    validarCrearProductoPromocion,
} from '../validadores/productoPromocionValidador.js';

export const productoPromocionRutas = Router();

productoPromocionRutas.get('/', listarProductoPromociones);
// Debe ir antes de '/:idProducto/:idPromocion' para que 'producto' no se interprete como un id
productoPromocionRutas.get('/producto/:idProducto', validarParamProducto, listarPromocionesPorProducto);
productoPromocionRutas.get('/:idProducto/:idPromocion', validarParamProductoPromocion, obtenerProductoPromocion);
productoPromocionRutas.post('/', validarCrearProductoPromocion, crearProductoPromocion);
productoPromocionRutas.delete('/:idProducto/:idPromocion', validarParamProductoPromocion, eliminarProductoPromocion);