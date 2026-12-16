import { pool } from '../config/bd.js';
import { conTransaccion } from '../utilidades/transaccion.js';
import { hashearContrasena,compararContrasena } from '../utilidades/CifrarContraseña.js';
import { ROLES_USUARIO } from '../utilidades/roles.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';



// Nunca se devuelve la contraseña
const SELECT_USUARIO = `
    SELECT u.id_usuario, u.nickname, u.rol, u.es_principal, u.estado,
           p.nombre, p.paterno, p.materno, p.fnacimiento, p.direccion, p.telefono, p.correo
    FROM usuario u
    INNER JOIN persona p ON p.id_persona = u.id_usuario`;

async function verificarNicknameDisponible(nickname, idUsuarioActual = 0) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM usuario WHERE nickname = ? AND id_usuario <> ?',
        [nickname, idUsuarioActual]
    );
    if (filas.length > 0) {
        throw new ErrorNegocio('El nickname ya está en uso', 409);
    }
}

// ---------- Funciones genéricas (internas, parametrizadas por rol) ----------

const listarPorRol = async (rol) => {
    const [filas] = await pool.execute(
        `${SELECT_USUARIO} WHERE u.rol = ? AND u.estado = 1 ORDER BY p.paterno, p.nombre`,
        [rol]
    );
    return filas;
};

const obtenerPorRolYId = async (rol, id) => {
    const [filas] = await pool.execute(
        `${SELECT_USUARIO} WHERE u.id_usuario = ? AND u.rol = ? AND u.estado = 1`,
        [id, rol]
    );
    return filas[0] ?? null;
};


const crearPorRol = async (rol, datos) => {
    await verificarNicknameDisponible(datos.nickname);
    const idUsuario = await conTransaccion(async (conexion) => {
        const [persona] = await conexion.execute(
            `INSERT INTO persona (nombre, paterno, materno, fnacimiento, telefono, correo)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                datos.nombre,
                datos.paterno || null,
                datos.materno || null,
                datos.fnacimiento || null,
                datos.telefono || null,
                datos.correo || null,
            ]
        );

        const hash = await hashearContrasena(datos.contrasena);
        const esPrincipal = rol === ROLES_USUARIO.ADMIN && datos.es_principal ? 1 : 0;

        const [usuario] = await conexion.execute(
            `INSERT INTO usuario (id_usuario, nickname, contrasena, rol, es_principal)
             VALUES (?, ?, ?, ?, ?)`,
            [persona.insertId, datos.nickname, hash, rol, esPrincipal]
        );
        return usuario.insertId;
    });

    return obtenerPorRolYId(rol, idUsuario);
};

const actualizarPorRol = async (rol, id, datos) => {
    await verificarNicknameDisponible(datos.nickname, id);
    const existe = await conTransaccion(async (conexion) => {
        const [filas] = await conexion.execute(
            `SELECT id_usuario FROM usuario WHERE id_usuario = ? AND rol = ? AND estado = 1 FOR UPDATE`,
            [id, rol]
        );
        if (filas.length === 0) return false;

        await conexion.execute(
            `UPDATE persona
             SET nombre = ?, paterno = ?, materno = ?, fnacimiento = ?, direccion = ?, telefono = ?, correo = ?
             WHERE id_persona = ?`,
            [
                datos.nombre,
                datos.paterno || null,
                datos.materno || null,
                datos.fnacimiento || null,
                datos.direccion || null,
                datos.telefono || null,
                datos.correo || null,
                filas[0].id_usuario,
            ]
        );

        let esPrincipal = null;
        if (datos.es_principal !== undefined) {
            esPrincipal = datos.es_principal ? 1 : 0;
        }

        let hash = null;
        if (datos.contrasena) {
            hash = await hashearContrasena(datos.contrasena);
        }

        await conexion.execute(
            `UPDATE usuario
            SET nickname = ?,
                es_principal = COALESCE(?, es_principal),
                contrasena = COALESCE(?, contrasena)
            WHERE id_usuario = ?`,
            [datos.nickname, esPrincipal, hash, id]
        );
        return true;
    });

    return existe ? obtenerPorRolYId(rol, id) : null;
};

// Eliminación lógica
const eliminarPorRol = async (rol, id) => {
    const [resultado] = await pool.execute(
        `UPDATE usuario SET estado = 0 WHERE id_usuario = ? AND rol = ? AND estado = 1`,
        [id, rol]
    );
    return resultado.affectedRows > 0;
};
async function buscarPorCredenciales(nickname, rol, contrasena) {
    const [filas] = await pool.execute(
        'SELECT id_usuario, contrasena FROM usuario WHERE nickname = ? AND rol = ? AND estado = 1',
        [nickname, rol]
    );
    if (filas.length === 0) {
        return null;
    }

    const coincide = await compararContrasena(contrasena, filas[0].contrasena);
    if (!coincide) {
        return null;
    }

    return obtenerPorRolYId(rol, filas[0].id_usuario);
}
// ---------- Métodos específicos por rol ----------

export const usuarioModelo = {
    buscarPorCredenciales,
    // ADMIN
    listarAdmins: () => listarPorRol(ROLES_USUARIO.ADMIN),
    obtenerAdminPorId: (id) => obtenerPorRolYId(ROLES_USUARIO.ADMIN, id),
    crearAdmin: (datos) => crearPorRol(ROLES_USUARIO.ADMIN, datos),
    actualizarAdmin: (id, datos) => actualizarPorRol(ROLES_USUARIO.ADMIN, id, datos),
    eliminarAdmin: (id) => eliminarPorRol(ROLES_USUARIO.ADMIN, id),

    // CLIENTE
    listarClientes: () => listarPorRol(ROLES_USUARIO.CLIENTE),
    obtenerClientePorId: (id) => obtenerPorRolYId(ROLES_USUARIO.CLIENTE, id),
    crearCliente: (datos) => crearPorRol(ROLES_USUARIO.CLIENTE, datos),
    actualizarCliente: (id, datos) => actualizarPorRol(ROLES_USUARIO.CLIENTE, id, datos),
    eliminarCliente: (id) => eliminarPorRol(ROLES_USUARIO.CLIENTE, id),
};
