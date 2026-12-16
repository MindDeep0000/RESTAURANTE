import { Router } from 'express';
import {
    listarProductoInsumos,
    listarInsumosPorProducto,
    obtenerProductoInsumo,
    crearProductoInsumo,
    actualizarProductoInsumo,
    eliminarProductoInsumo,
} from '../controladores/productoInsumoControlador.js';
import {
    validarParamProducto,
    validarParamProductoInsumo,
    validarCrearProductoInsumo,
    validarActualizarProductoInsumo
} from '../validadores/productoInsumoValidador.js';

export const productoInsumoRutas = Router();

productoInsumoRutas.get('/', listarProductoInsumos);
// Debe ir antes de '/:idProducto/:idInsumo' para que 'producto' no se interprete como un id
productoInsumoRutas.get('/producto/:idProducto', validarParamProducto, listarInsumosPorProducto);
productoInsumoRutas.get('/:idProducto/:idInsumo', validarParamProductoInsumo, obtenerProductoInsumo);
productoInsumoRutas.post('/', validarCrearProductoInsumo, crearProductoInsumo);
productoInsumoRutas.put('/:idProducto/:idInsumo', validarActualizarProductoInsumo, actualizarProductoInsumo);
productoInsumoRutas.delete('/:idProducto/:idInsumo', validarParamProductoInsumo, eliminarProductoInsumo);