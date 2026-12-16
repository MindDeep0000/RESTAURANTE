import { usuarioModelo } from '../modelos/usuarioModelo.js';
import { manejarError } from '../utilidades/manejarError.js';

// ---------- Fábricas de handlers (evitan repetir código por rol) ----------

const listar = (metodoModelo) => async (req, res) => {
    try {
        const resultado = await metodoModelo();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const obtenerPorId = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.params.id);
        if (!resultado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const crear = (metodoModelo) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const actualizar = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.params.id, req.body);
        if (!resultado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const eliminar = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const eliminado = await metodoModelo(req.params.id);
        if (!eliminado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json({ mensaje: `${etiqueta} eliminado correctamente` });
    } catch (error) {
        manejarError(res, error);
    }
};

export const buscarUsuarioPorCredenciales = async (req, res) => {
    try {
        const { nickname, rol, contrasena } = req.body;
        const resultado = await usuarioModelo.buscarPorCredenciales(nickname, rol, contrasena);
        if (!resultado) {
            return res.status(401).json({ encontrado: false });
        }
        res.json({encontrado: true, ...resultado});
    } catch (error) {
        manejarError(res, error);
    }
};

// ---------- ADMIN ----------
export const listarAdmins = listar(usuarioModelo.listarAdmins);
export const obtenerAdminPorId = obtenerPorId(usuarioModelo.obtenerAdminPorId, 'Administrador');
export const crearAdmin = crear(usuarioModelo.crearAdmin);
export const actualizarAdmin = actualizar(usuarioModelo.actualizarAdmin, 'Administrador');
export const eliminarAdmin = eliminar(usuarioModelo.eliminarAdmin, 'Administrador');

// ---------- CLIENTE ----------
export const listarClientes = listar(usuarioModelo.listarClientes);
export const obtenerClientePorId = obtenerPorId(usuarioModelo.obtenerClientePorId, 'Cliente');
export const crearCliente = crear(usuarioModelo.crearCliente);
export const actualizarCliente = actualizar(usuarioModelo.actualizarCliente, 'Cliente');
export const eliminarCliente = eliminar(usuarioModelo.eliminarCliente, 'Cliente');
