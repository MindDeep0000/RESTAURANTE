import { pool } from '../config/bd.js';

const SELECT_PROMOCION = `
    SELECT id_promocion, nombre, descuento, condicion,
           DATE_FORMAT(fechaini, '%Y-%m-%d') AS fechaini,
           DATE_FORMAT(fechafin, '%Y-%m-%d') AS fechafin,
           estado
    FROM promocion`;

async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_PROMOCION} WHERE estado = 1 ORDER BY fechaini DESC, nombre`
    );
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await pool.execute(
        `${SELECT_PROMOCION} WHERE id_promocion = ? AND estado = 1`,
        [id]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO promocion (nombre, descuento, condicion, fechaini, fechafin)
         VALUES (?, ?, ?, ?, ?)`,
        [datos.nombre, datos.descuento, datos.condicion || null, datos.fechaini, datos.fechafin]
    );
    return obtenerPorId(resultado.insertId);
}

async function actualizar(id, datos) {
    const existente = await obtenerPorId(id);
    if (!existente) {
        return null;
    }

    await pool.execute(
        `UPDATE promocion
         SET nombre = ?, descuento = ?, condicion = ?, fechaini = ?, fechafin = ?
         WHERE id_promocion = ?`,
        [datos.nombre, datos.descuento, datos.condicion || null, datos.fechaini, datos.fechafin, id]
    );
    return obtenerPorId(id);
}

// Eliminación lógica
async function eliminar(id) {
    const [resultado] = await pool.execute(
        'UPDATE promocion SET estado = 0 WHERE id_promocion = ? AND estado = 1',
        [id]
    );
    return resultado.affectedRows > 0;
}

export const promocionModelo = { listar, obtenerPorId, crear, actualizar, eliminar };