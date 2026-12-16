import { matchedData } from 'express-validator';
import { accesoModelo } from '../modelos/accesoModelo.js';
import { manejarError2 } from '../utilidades/manejarError.js';

export const listarAccesos = async (req, res) => {
    try {
        const filtros = matchedData(req, { locations: ['query'] });
        const resultado = await accesoModelo.listar(filtros);
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const listarAccesosPorUsuario = async (req, res) => {
    try {
        const { idUsuario } = matchedData(req, { locations: ['params'] });
        const filtros = matchedData(req, { locations: ['query'] });
        const resultado = await accesoModelo.listar({ ...filtros, id_usuario: idUsuario });
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const obtenerAccesoPorId = async (req, res) => {
    try {
        const resultado = await accesoModelo.obtenerPorId(req.params.id);
        if (!resultado) return res.status(404).json({ mensaje: 'Acceso no encontrado' });
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};

export const registrarAcceso = async (req, res) => {
    try {
        const resultado = await accesoModelo.registrar({
            id_usuario: req.body.id_usuario,
            evento: req.body.evento,
            ip: req.ip ?? null,
            navegador: req.get('user-agent')?.slice(0, 255) ?? null,
        });
        res.status(201).json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
};