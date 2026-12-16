import { Router } from 'express';
import {
    listarEntradas,
    listarEntradasPorInsumo,
    obtenerEntradaPorId,
    crearEntrada,
    actualizarEntrada,
    eliminarEntrada,
} from '../controladores/entradaInsumoControlador.js';
import {
    validarIdEntrada,
    validarIdInsumoEntrada,
    validarCrearEntrada,
    validarActualizarEntrada,
} from '../validadores/entradaInsumoValidador.js';

export const entradaInsumoRutas = Router();

entradaInsumoRutas.get('/', listarEntradas);
// Debe ir antes de '/:id' para que 'insumo' no se interprete como un id
entradaInsumoRutas.get('/insumo/:idInsumo', validarIdInsumoEntrada, listarEntradasPorInsumo);
entradaInsumoRutas.get('/:id', validarIdEntrada, obtenerEntradaPorId);
entradaInsumoRutas.post('/', validarCrearEntrada, crearEntrada);
entradaInsumoRutas.put('/:id', validarActualizarEntrada, actualizarEntrada);
entradaInsumoRutas.delete('/:id', validarIdEntrada, eliminarEntrada);