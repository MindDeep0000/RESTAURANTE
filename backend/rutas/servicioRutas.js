import { Router } from 'express';
import {
    listarServicios,
    obtenerServicioPorId,
    crearServicio,
    actualizarServicio,
    eliminarServicio
} from '../controladores/servicioControlador.js';
import {
    validarIdServicio,
    validarCrearServicio,
    validarActualizarServicio,
} from '../validadores/servicioValidador.js';

export const servicioRutas = Router();

servicioRutas.get('/', listarServicios);
servicioRutas.get('/:id', validarIdServicio, obtenerServicioPorId);
servicioRutas.post('/', validarCrearServicio, crearServicio);
servicioRutas.put('/:id', validarActualizarServicio, actualizarServicio);
servicioRutas.delete('/:id', validarIdServicio, eliminarServicio);