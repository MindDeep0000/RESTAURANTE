import { body, param, query } from 'express-validator';
import { validar } from '../utilidades/validar.js';
import { reglasId } from './personaValidador.js';

const reglasFiltros = [
    query('id_usuario').optional().isInt({ min: 1 }).withMessage('id_usuario debe ser un entero positivo').toInt(),
    query('evento').optional().trim().isLength({ max: 100 }).withMessage('evento admite máximo 100 caracteres'),
    query('desde').optional().isISO8601().withMessage('desde debe ser una fecha válida (YYYY-MM-DD)'),
    query('hasta').optional().isISO8601().withMessage('hasta debe ser una fecha válida (YYYY-MM-DD)'),
    query('limite').optional().isInt({ min: 1, max: 200 }).withMessage('limite debe estar entre 1 y 200').toInt(),
    query('pagina').optional().isInt({ min: 1 }).withMessage('pagina debe ser un entero positivo').toInt(),
];

export const validarIdAcceso = [reglasId, validar];

export const validarListarAccesos = [...reglasFiltros, validar];

export const validarAccesosPorUsuario = [
    param('idUsuario').isInt({ min: 1 }).withMessage('idUsuario debe ser un entero positivo').toInt(),
    ...reglasFiltros,
    validar,
];

// La IP y el navegador NO se reciben por body: los toma el servidor de la petición
export const validarRegistrarAcceso = [
    body('id_usuario').isInt({ min: 1 }).withMessage('id_usuario debe ser un entero positivo').toInt(),
    body('evento').trim().notEmpty().withMessage('El evento es obligatorio')
        .isLength({ max: 100 }).withMessage('El evento admite máximo 100 caracteres'),
    validar,
];