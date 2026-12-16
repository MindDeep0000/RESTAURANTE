import { Router } from 'express';
import {
    listarProductos,
    listarProductosConPromocion,
    listarProductosPorCategoria,
    listarProductosConCategoria,
    listarCalificaciones,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductoNoDisp
} from '../controladores/productoControlador.js';
import {
    validarIdProducto,
    validarIdCategoria,
    validarCrearProducto,
    validarActualizarProducto,
} from '../validadores/productoValidador.js';

export const productoRutas = Router();

productoRutas.get('/', listarProductos);

// Debe ir antes de '/:id' para que 'con-promocion' no se interprete como un id
productoRutas.get('/productosYcategoria', listarProductosConCategoria)
productoRutas.get('/con-promocion', listarProductosConPromocion);
productoRutas.get('/calificaciones', listarCalificaciones);
productoRutas.get('/categorias', listarProductosPorCategoria);
productoRutas.get('/:id', validarIdProducto, obtenerProductoPorId);
productoRutas.get('/:id', validarIdProducto, obtenerProductoPorId);
productoRutas.post('/', validarCrearProducto, crearProducto);
productoRutas.put('/:id', validarActualizarProducto, actualizarProducto);
productoRutas.delete('/:id', validarIdProducto, eliminarProducto);