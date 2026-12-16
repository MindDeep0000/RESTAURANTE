import { reservaModelo } from '../modelos/reservaModelo.js';
import { manejarError2 } from '../utilidades/manejarError.js';

export const listarReservas = async (req, res) => {
    try {
        const resultado = await reservaModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const listarReservasPorUsuario = async (req, res) => {
    try {
        const resultado = await reservaModelo.listarPorUsuario(req.params.idUsuario);
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const obtenerReservaPorId = async (req, res) => {
    try {
        const resultado = await reservaModelo.obtenerPorId(req.params.id);
        if (!resultado) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const crearReserva = async (req, res) => {
    try {
        const resultado = await reservaModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const actualizarReserva = async (req, res) => {
    try {
        const resultado = await reservaModelo.actualizar(req.params.id, req.body);
        if (!resultado) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const eliminarReserva = async (req, res) => {
    try {
        const eliminado = await reservaModelo.eliminar(req.params.id);
        if (!eliminado) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json({ mensaje: 'Reserva cancelada correctamente' });
    } catch (error) {
        manejarError2(res, error);
    }
};