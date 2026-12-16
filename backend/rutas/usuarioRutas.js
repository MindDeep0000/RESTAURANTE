import { Router } from 'express';
import {
    listarAdmins,
    obtenerAdminPorId,
    crearAdmin,
    actualizarAdmin,
    eliminarAdmin,
    listarClientes,
    obtenerClientePorId,
    crearCliente,
    actualizarCliente,
    buscarUsuarioPorCredenciales
} from '../controladores/usuarioControlador.js';
import {
    validarIdUsuario,
    validarBuscarUsuario,
    validarCrearUsuario,
    validarActualizarUsuario,
} from '../validadores/usuarioValidador.js';

export const usuarioRutas = Router();

// ----- Administradores -----
usuarioRutas.get('/admins', listarAdmins);
usuarioRutas.get('/admins/:id', validarIdUsuario, obtenerAdminPorId);
usuarioRutas.post('/admins', validarCrearUsuario, crearAdmin);
usuarioRutas.patch('/admins/:id', validarActualizarUsuario, actualizarAdmin);
usuarioRutas.delete('/admins/:id', validarIdUsuario, eliminarAdmin);

// ----- Clientes -----
usuarioRutas.get('/clientes', listarClientes);
usuarioRutas.get('/clientes/:id', validarIdUsuario, obtenerClientePorId);
usuarioRutas.post('/clientes', validarCrearUsuario, crearCliente);
usuarioRutas.patch('/clientes/:id', validarActualizarUsuario, actualizarCliente);

// ----- Buscar usuario ------
usuarioRutas.post('/buscar', validarBuscarUsuario, buscarUsuarioPorCredenciales);