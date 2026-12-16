import { Router } from 'express';
import {
    listarPromociones,
    obtenerPromocionPorId,
    crearPromocion,
    actualizarPromocion,
    eliminarPromocion,
} from '../controladores/promocionControlador.js';
import {
    validarIdPromocion,
    validarCrearPromocion,
    validarActualizarPromocion,
} from '../validadores/promocionValidador.js';

export const promocionRutas = Router();

promocionRutas.get('/', listarPromociones);
promocionRutas.get('/:id', validarIdPromocion, obtenerPromocionPorId);
promocionRutas.post('/', validarCrearPromocion, crearPromocion);
promocionRutas.put('/:id', validarActualizarPromocion, actualizarPromocion);
promocionRutas.delete('/:id', validarIdPromocion, eliminarPromocion);