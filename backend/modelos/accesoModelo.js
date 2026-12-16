import { pool } from '../config/bd.js';

const SELECT_ACCESO = `
    SELECT a.id_acceso, a.id_usuario, u.nickname,
           DATE_FORMAT(a.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_hora,
           a.ip, a.navegador, a.evento
    FROM acceso a
    INNER JOIN usuario u ON u.id_usuario = a.id_usuario`;

// Convierte la fecha al formato de MySQL.
// Si solo trae el día (YYYY-MM-DD), le agrega la hora de inicio o de fin del día.
function aFechaMysql(fecha, esFechaFinal) {
    if (fecha.length === 10) {
        if (esFechaFinal) {
            return fecha + ' 23:59:59';
        }
        return fecha + ' 00:00:00';
    }
    return fecha.replace('T', ' ').slice(0, 19);
}

// Filtros opcionales: id_usuario, evento, desde, hasta
// Paginación: limite (50 por defecto) y pagina (1 por defecto)
async function listar(filtros = {}) {
    const id_usuario = filtros.id_usuario;
    const evento = filtros.evento;
    const desde = filtros.desde;
    const hasta = filtros.hasta;
    const limite = Number(filtros.limite) || 50;
    const pagina = Number(filtros.pagina) || 1;

    let sql = SELECT_ACCESO + ' WHERE 1 = 1';
    const valores = [];

    if (id_usuario) {
        sql += ' AND a.id_usuario = ?';
        valores.push(id_usuario);
    }

    if (evento) {
        sql += ' AND a.evento = ?';
        valores.push(evento);
    }

    if (desde) {
        sql += ' AND a.fecha_hora >= ?';
        valores.push(aFechaMysql(desde, false));
    }

    if (hasta) {
        sql += ' AND a.fecha_hora <= ?';
        valores.push(aFechaMysql(hasta, true));
    }

    sql += ' ORDER BY a.fecha_hora DESC, a.id_acceso DESC LIMIT ? OFFSET ?';
    valores.push(limite);
    valores.push((pagina - 1) * limite);

    // Se usa query() porque LIMIT ? falla con execute() en MySQL 8
    const [filas] = await pool.query(sql, valores);
    return filas;
}

const obtenerPorId = async (id) => {
    const [filas] = await pool.execute(`${SELECT_ACCESO} WHERE a.id_acceso = ?`, [id]);
    return filas[0] ?? null;
};

// También se puede llamar desde el login: accesoModelo.registrar({ id_usuario, evento: 'login', ip, navegador })
const registrar = async ({ id_usuario, evento, ip = null, navegador = null }) => {
    const [resultado] = await pool.execute(
        `INSERT INTO acceso (id_usuario, ip, navegador, evento) VALUES (?, ?, ?, ?)`,
        [id_usuario, ip, navegador, evento]
    );
    return obtenerPorId(resultado.insertId);
};

export const accesoModelo = { listar, obtenerPorId, registrar };