import { productoModelo } from '../modelos/productoModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export async function listarProductos(req, res) {
    try {
        const resultado = await productoModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarProductosConPromocion(req, res) {
    try {
        const resultado = await productoModelo.listarConPromocion();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerProductoPorId(req, res) {
    try {
        const resultado = await productoModelo.obtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerProductoNoDisp(req, res) {
    try {
        const resultado = await productoModelo.noObtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}


export async function crearProducto(req, res) {
    try {
        console.log(req.body);
        const resultado = await productoModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function actualizarProducto(req, res) {
    try {

        const resultado = await productoModelo.actualizar(req.params.id, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function eliminarProducto(req, res) {
    try {
        const eliminado = await productoModelo.eliminar(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarProductosPorCategoria(req, res) {
    try {
        const resultado = await productoModelo.listarPorCategoria();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarCalificaciones(req, res) {
    try {
        const resultado = await productoModelo.listarCalificaciones();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarProductosConCategoria(req, res) {
    try {
        const resultado = await productoModelo.listarConCategoria();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}