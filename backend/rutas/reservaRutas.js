import { Router } from 'express';
import {
    listarReservasPorUsuario,
    listarReservas,
    obtenerReservaPorId,
    crearReserva,
    actualizarReserva,
    eliminarReserva
} from '../controladores/reservaControlador.js';
import {
    validarIdReserva,
    validarIdUsuarioReserva,
    validarCrearReserva,
    validarActualizarReserva,
} from '../validadores/reservaValidador.js';

export const reservaRutas = Router();

reservaRutas.get('/', listarReservas);
// Debe ir antes de '/:id' para que 'usuario' no se interprete como un id
reservaRutas.get('/usuario/:idUsuario', validarIdUsuarioReserva, listarReservasPorUsuario);
reservaRutas.get('/:id', validarIdReserva, obtenerReservaPorId);
reservaRutas.post('/', validarCrearReserva, crearReserva);
reservaRutas.put('/:id', validarActualizarReserva, actualizarReserva);
reservaRutas.delete('/:id', validarIdReserva, eliminarReserva);