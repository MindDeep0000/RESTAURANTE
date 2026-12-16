import { pool } from '../config/bd.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

// fecha_hora se devuelve como texto 'YYYY-MM-DD HH:mm:ss' para evitar desfases de zona horaria
const SELECT_RESERVA = `
    SELECT r.id_reserva, r.id_usuario, u.nickname,
           r.id_servicio, s.nombre AS servicio,
           DATE_FORMAT(r.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_hora,
           r.cant_personas, r.tipo
    FROM reserva r
    INNER JOIN usuario u  ON u.id_usuario  = r.id_usuario
    INNER JOIN servicio s ON s.id_servicio = r.id_servicio`;

const verificarUsuario = async (idUsuario) => {
    const [filas] = await pool.execute(
        `SELECT 1 FROM usuario WHERE id_usuario = ? AND estado = 1`,
        [idUsuario]
    );
    if (filas.length === 0) throw new ErrorNegocio('El usuario no existe o está inactivo', 400);
};

const verificarServicio = async (idServicio) => {
    const [filas] = await pool.execute(
        `SELECT 1 FROM servicio WHERE id_servicio = ? AND estado = 1`,
        [idServicio]
    );
    if (filas.length === 0) throw new ErrorNegocio('El servicio no existe o está inactivo', 400);
};

const listar = async () => {
    const [filas] = await pool.execute(`${SELECT_RESERVA} ORDER BY r.fecha_hora DESC`);
    return filas;
};

const listarPorUsuario = async (idUsuario) => {
    const [filas] = await pool.execute(
        `${SELECT_RESERVA} WHERE r.id_usuario = ? ORDER BY r.fecha_hora DESC`,
        [idUsuario]
    );
    return filas;
};

const obtenerPorId = async (id) => {
    const [filas] = await pool.execute(`${SELECT_RESERVA} WHERE r.id_reserva = ?`, [id]);
    return filas[0] ?? null;
};

const crear = async (datos) => {
    await verificarUsuario(datos.id_usuario);
    await verificarServicio(datos.id_servicio);

    const [resultado] = await pool.execute(
        `INSERT INTO reserva (id_usuario, id_servicio, fecha_hora, cant_personas, tipo)
         VALUES (?, ?, ?, ?, ?)`,
        [datos.id_usuario, datos.id_servicio, datos.fecha_hora, datos.cant_personas, datos.tipo || null]
    );
    return obtenerPorId(resultado.insertId);
};

// El usuario dueño de la reserva no se puede cambiar
const actualizar = async (id, datos) => {
    const existente = await obtenerPorId(id);
    if (!existente) return null;

    await verificarServicio(datos.id_servicio);

    await pool.execute(
        `UPDATE reserva
         SET id_servicio = ?, fecha_hora = ?, cant_personas = ?, tipo = ?
         WHERE id_reserva = ?`,
        [datos.id_servicio, datos.fecha_hora, datos.cant_personas, datos.tipo || null, id]
    );
    return obtenerPorId(id);
};

// La tabla reserva no tiene columna `estado`, por eso la baja es física (cancelar reserva)
const eliminar = async (id) => {
    const [resultado] = await pool.execute(`DELETE FROM reserva WHERE id_reserva = ?`, [id]);
    return resultado.affectedRows > 0;
};

export const reservaModelo = { listar, listarPorUsuario, obtenerPorId, crear, actualizar, eliminar };