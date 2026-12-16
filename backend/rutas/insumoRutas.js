import { Router } from 'express';
import {
    listarInsumos,
    totalEntradas,
    obtenerInsumoPorId,
    crearInsumo,
    actualizarInsumo,
    eliminarInsumo,
} from '../controladores/InsumoControlador.js';
import {
    validarIdInsumo,
    validarCrearInsumo,
    validarActualizarInsumo,
} from '../validadores/insumoValidador.js';

export const insumoRutas = Router();

insumoRutas.get('/', listarInsumos);
insumoRutas.get('/total', totalEntradas);
insumoRutas.get('/:id', validarIdInsumo, obtenerInsumoPorId);
insumoRutas.post('/', validarCrearInsumo, crearInsumo);
insumoRutas.put('/:id', validarActualizarInsumo, actualizarInsumo);
insumoRutas.delete('/:id', validarIdInsumo, eliminarInsumo);