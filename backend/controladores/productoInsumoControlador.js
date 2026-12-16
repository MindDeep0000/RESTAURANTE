import { productoInsumoModelo } from '../modelos/productoInsumoModelo.js';
import { manejarError2 } from '../utilidades/manejarError.js';

export async function listarProductoInsumos(req, res) {
    try {
        const resultado = await productoInsumoModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function listarInsumosPorProducto(req, res) {
    try {
        const resultado = await productoInsumoModelo.listarPorProducto(req.params.idProducto);
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function obtenerProductoInsumo(req, res) {
    try {
        const { idProducto, idInsumo } = req.params;
        const resultado = await productoInsumoModelo.obtenerPorIds(idProducto, idInsumo);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'El producto no tiene ese insumo' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function crearProductoInsumo(req, res) {
    try {
        const resultado = await productoInsumoModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function actualizarProductoInsumo(req, res) {
    try {
        const { idProducto, idInsumo } = req.params;
        const resultado = await productoInsumoModelo.actualizar(idProducto, idInsumo, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'El producto no tiene ese insumo' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function eliminarProductoInsumo(req, res) {
    try {
        const { idProducto, idInsumo } = req.params;
        const eliminado = await productoInsumoModelo.eliminar(idProducto, idInsumo);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'El producto no tiene ese insumo' });
        }
        res.json({ mensaje: 'Insumo quitado del producto correctamente' });
    } catch (error) {
        manejarError2(res, error);
    }
}