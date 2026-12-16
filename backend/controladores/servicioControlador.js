import { servicioModelo } from '../modelos/servicioModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

export const listarServicios = async (req, res) => {
    try {
        const resultado = await servicioModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

export const obtenerServicioPorId = async (req, res) => {
    try {
        const resultado = await servicioModelo.obtenerPorId(req.params.id);
        if (!resultado) return res.status(404).json({ mensaje: 'Servicio no encontrado' });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

export const crearServicio = async (req, res) => {
    try {
        const resultado = await servicioModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

export const actualizarServicio = async (req, res) => {
    try {
        const resultado = await servicioModelo.actualizar(req.params.id, req.body);
        if (!resultado) return res.status(404).json({ mensaje: 'Servicio no encontrado' });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

export const eliminarServicio = async (req, res) => {
    try {
        const eliminado = await servicioModelo.eliminar(req.params.id);
        if (!eliminado) return res.status(404).json({ mensaje: 'Servicio no encontrado' });
        res.json({ mensaje: 'Servicio eliminado correctamente' });
    } catch (error) {
        manejarError(res, error);
    }
};