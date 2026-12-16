import { Router } from 'express';
import {
    listarDetallesCompra,
    listarDetallesPorCompra,
    obtenerDetalleCompra,
    crearDetalleCompra,
    actualizarDetalleCompra,
    eliminarDetalleCompra,
} from '../controladores/detalleCompraControlador.js';
import {
    validarParamCompra,
    validarParamDetalleCompra,
    validarCrearDetalleCompra,
    validarActualizarDetalleCompra,
} from '../validadores/detalleCompraValidador.js';

export const detalleCompraRutas = Router();

detalleCompraRutas.get('/', listarDetallesCompra);
// Debe ir antes de '/:idCompra/:idProducto' para que 'compra' no se interprete como un id
detalleCompraRutas.get('/compra/:idCompra', validarParamCompra, listarDetallesPorCompra);
detalleCompraRutas.get('/:idCompra/:idProducto', validarParamDetalleCompra, obtenerDetalleCompra);
detalleCompraRutas.post('/', validarCrearDetalleCompra, crearDetalleCompra);
detalleCompraRutas.put('/:idCompra/:idProducto', validarActualizarDetalleCompra, actualizarDetalleCompra);
detalleCompraRutas.delete('/:idCompra/:idProducto', validarParamDetalleCompra, eliminarDetalleCompra);