import { body } from 'express-validator';
import { validar } from '../utilidades/Validar.js';
import { reglasId, reglasPersona } from './personaValidador.js';

const reglasCuenta = [
    body('nickname').trim()
        .isLength({ min: 3, max: 50 }).withMessage('El nickname debe tener entre 3 y 50 caracteres')
        .matches(/^[\w.-]+$/).withMessage('El nickname solo admite letras, números, punto, guion y guion bajo')
];

const reglaContrasenaObligatoria = body('contrasena')
    .isLength({ min: 8, max: 72 }).withMessage('La contraseña debe tener entre 8 y 72 caracteres');

const reglaContrasenaOpcional = body('contrasena').optional({ values: 'falsy' })
    .isLength({ min: 8, max: 72 }).withMessage('La contraseña debe tener entre 8 y 72 caracteres');

export const validarIdUsuario = [reglasId, validar];

export const validarCrearUsuario = [
    ...reglasPersona,
    ...reglasCuenta,
    reglaContrasenaObligatoria,
    validar,
];

export const validarActualizarUsuario = [
    reglasId,
    ...reglasPersona,
    ...reglasCuenta,
    reglaContrasenaOpcional,
    validar,
];

export const validarBuscarUsuario = [
    body('nickname').trim().notEmpty().withMessage('El nickname es obligatorio'),
    body('rol').isIn(['admin', 'cliente']).withMessage("El rol debe ser 'admin' o 'cliente'"),
    body('contrasena').notEmpty().withMessage('La contraseña es obligatoria'),
    validar,
];
