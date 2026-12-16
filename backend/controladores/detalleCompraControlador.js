import { detalleCompraModelo } from '../modelos/detalleCompraModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export async function listarDetallesCompra(req, res) {
    try {
        const resultado = await detalleCompraModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarDetallesPorCompra(req, res) {
    try {
        const resultado = await detalleCompraModelo.listarPorCompra(req.params.idCompra);
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerDetalleCompra(req, res) {
    try {
        const { idCompra, idProducto } = req.params;
        const resultado = await detalleCompraModelo.obtenerPorIds(idCompra, idProducto);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'La compra no incluye ese producto' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function crearDetalleCompra(req, res) {
    try {
        const resultado = await detalleCompraModelo.crear(req.body); 
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function actualizarDetalleCompra(req, res) {
    try {
        const { idCompra, idProducto } = req.params;
        const resultado = await detalleCompraModelo.actualizar(idCompra, idProducto, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'La compra no incluye ese producto' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function eliminarDetalleCompra(req, res) {
    try {
        const { idCompra, idProducto } = req.params;
        const eliminado = await detalleCompraModelo.eliminar(idCompra, idProducto);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'La compra no incluye ese producto' });
        }
        res.json({ mensaje: 'Producto quitado de la compra correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
}