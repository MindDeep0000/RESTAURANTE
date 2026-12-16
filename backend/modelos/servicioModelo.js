import { pool } from '../config/bd.js';

const COLUMNAS = 'id_servicio, nombre, descripcion, costo, estado, url_imagen';

const listar = async () => {
    const [filas] = await pool.execute(
        `SELECT ${COLUMNAS} FROM servicio WHERE estado = 1`
    );
    return filas;
};

const obtenerPorId = async (id) => {
    const [filas] = await pool.execute(
        `SELECT ${COLUMNAS} FROM servicio WHERE id_servicio = ? AND estado = 1`,
        [id]
    );
    return filas[0] ?? null;
};

const crear = async (datos) => {
    const [resultado] = await pool.execute(
        `INSERT INTO servicio (nombre, descripcion) VALUES (?, ?)`,
        [datos.nombre, datos.descripcion || null]
    );
    return obtenerPorId(resultado.insertId);
};

const actualizar = async (id, datos) => {
    const existente = await obtenerPorId(id);
    if (!existente) return null;

    await pool.execute(
        `UPDATE servicio SET nombre = ?, descripcion = ? , descuento=?, condicion=? WHERE id_servicio = ?`,
        [datos.nombre, datos.descripcion, datos.descuento, datos.condicion]
    );
    return obtenerPorId(id);
};

// Eliminación lógica
const eliminar = async (id) => {
    const [resultado] = await pool.execute(
        `UPDATE servicio SET estado = 0 WHERE id_servicio = ? AND estado = 1`,
        [id]
    );
    return resultado.affectedRows > 0;
};

export const servicioModelo = { listar, obtenerPorId, crear, actualizar, eliminar };
