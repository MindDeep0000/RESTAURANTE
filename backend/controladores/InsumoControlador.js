import { insumoModelo } from '../modelos/insumoModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export async function listarInsumos(req, res) {
    try {
        const resultado = await insumoModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerInsumoPorId(req, res) {
    try {
        const resultado = await insumoModelo.obtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Insumo no encontrado' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function crearInsumo(req, res) {
    try {
        const resultado = await insumoModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function actualizarInsumo(req, res) {
    try {
        const resultado = await insumoModelo.actualizar(req.params.id, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Insumo no encontrado' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function eliminarInsumo(req, res) {
    try {
        const eliminado = await insumoModelo.eliminar(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Insumo no encontrado' });
        }
        res.json({ mensaje: 'Insumo eliminado correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
}

export async function totalEntradas(req, res) {
    try {
        const [ resultado ] = await insumoModelo.calcularTotal();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}