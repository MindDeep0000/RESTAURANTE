import { entradaInsumoModelo } from '../modelos/entradaInsumoModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export async function listarEntradas(req, res) {
    try {
        const resultado = await entradaInsumoModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function listarEntradasPorInsumo(req, res) {
    try {
        const resultado = await entradaInsumoModelo.listarPorInsumo(req.params.idInsumo);
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function obtenerEntradaPorId(req, res) {
    try {
        const resultado = await entradaInsumoModelo.obtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Entrada de insumo no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function crearEntrada(req, res) {
    try {
        const resultado = await entradaInsumoModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function actualizarEntrada(req, res) {
    try {
        const resultado = await entradaInsumoModelo.actualizar(req.params.id, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Entrada de insumo no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

export async function eliminarEntrada(req, res) {
    try {
        const eliminado = await entradaInsumoModelo.eliminar(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Entrada de insumo no encontrada' });
        }
        res.json({ mensaje: 'Entrada de insumo eliminada correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
}