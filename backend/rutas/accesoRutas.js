import { Router } from 'express';
import * as ctrl from '../controladores/accesoControlador.js';
import {
    validarIdAcceso,
    validarListarAccesos,
    validarAccesosPorUsuario,
    validarRegistrarAcceso,
} from '../validadores/accesoValidador.js';

export const accesoRutas = Router();

accesoRutas.get('/', validarListarAccesos, ctrl.listarAccesos);
// Debe ir antes de '/:id' para que 'usuario' no se interprete como un id
accesoRutas.get('/usuario/:idUsuario', validarAccesosPorUsuario, ctrl.listarAccesosPorUsuario);
accesoRutas.get('/:id', validarIdAcceso, ctrl.obtenerAccesoPorId);
accesoRutas.post('/', validarRegistrarAcceso, ctrl.registrarAcceso);