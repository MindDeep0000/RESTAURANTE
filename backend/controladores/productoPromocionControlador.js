import { productoPromocionModelo } from '../modelos/productoPromocionModelo.js';
import { manejarError2 } from '../utilidades/manejarError.js';

export async function listarProductoPromociones(req, res) {
    try {
        const resultado = await productoPromocionModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function listarPromocionesPorProducto(req, res) {
    try {
        const resultado = await productoPromocionModelo.listarPorProducto(req.params.idProducto);
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function obtenerProductoPromocion(req, res) {
    try {
        const { idProducto, idPromocion } = req.params;
        const resultado = await productoPromocionModelo.obtenerPorIds(idProducto, idPromocion);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'El producto no tiene esa promoción' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function crearProductoPromocion(req, res) {
    try {
        const resultado = await productoPromocionModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function eliminarProductoPromocion(req, res) {
    try {
        const { idProducto, idPromocion } = req.params;
        const eliminado = await productoPromocionModelo.eliminar(idProducto, idPromocion);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'El producto no tiene esa promoción' });
        }
        res.json({ mensaje: 'Promoción quitada del producto correctamente' });
    } catch (error) {
        manejarError2(res, error);
    }
}