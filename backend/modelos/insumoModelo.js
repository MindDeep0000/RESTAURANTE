import { pool } from '../config/bd.js';

const COLUMNAS = 'id_insumo, nombre, precio, stock, disponible';

async function listar() {
    const [filas] = await pool.execute(
        `SELECT ${COLUMNAS} FROM insumo WHERE disponible = 1 ORDER BY nombre`
    );
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await pool.execute(
        `SELECT ${COLUMNAS} FROM insumo WHERE id_insumo = ? AND disponible = 1`,
        [id]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
    const [resultado] = await pool.execute(
        'INSERT INTO insumo (nombre, precio, stock) VALUES (?, ?, ?)',
        [datos.nombre, datos.precio, datos.stock ?? 0]
    );
    return obtenerPorId(resultado.insertId);
}

// Si no se envía el stock, se conserva el actual
async function actualizar(id, datos) {
    const existente = await obtenerPorId(id);
    if (!existente) {
        return null;
    }

    await pool.execute(
        'UPDATE insumo SET nombre = ?, precio = ?, stock = COALESCE(?, stock) WHERE id_insumo = ?',
        [datos.nombre, datos.precio, datos.stock ?? null, id]
    );
    return obtenerPorId(id);
}

// Eliminación lógica
async function eliminar(id) {
    const [resultado] = await pool.execute(
        'UPDATE insumo SET disponible = 0 WHERE id_insumo = ? AND disponible = 1',
        [id]
    );
    return resultado.affectedRows > 0;
}

async function calcularTotal() {
    const [filas] = await pool.execute(
        `SELECT sum(total) as ingresos from insumo I join entrada_insumo e on i.id_insumo = e.id_insumo`
    );
    return filas;
}


export const insumoModelo = { listar, obtenerPorId, crear, actualizar, eliminar, calcularTotal };