import { promocionModelo } from '../modelos/promocionModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export async function listarPromociones(req, res) {
    try {
        const resultado = await promocionModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerPromocionPorId(req, res) {
    try {
        const resultado = await promocionModelo.obtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Promoción no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function crearPromocion(req, res) {
    try {
        const resultado = await promocionModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function actualizarPromocion(req, res) {
    try {
        const resultado = await promocionModelo.actualizar(req.params.id, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Promoción no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function eliminarPromocion(req, res) {
    try {
        const eliminado = await promocionModelo.eliminar(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Promoción no encontrada' });
        }
        res.json({ mensaje: 'Promoción eliminada correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
}