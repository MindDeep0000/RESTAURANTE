    import { pool } from '../config/bd.js';
import { conTransaccion } from '../utilidades/transaccion.js';
import { ROLES_EMPLEADO } from '../utilidades/roles.js';

const SELECT_EMPLEADO = `
    SELECT e.id_empleado, e.sueldo, e.rol_interno, e.fingreso, e.estado,
           p.nombre, p.paterno, p.materno, p.fnacimiento, p.direccion, p.telefono, p.correo
    FROM empleado e
    INNER JOIN persona p ON p.id_persona = e.id_empleado`;

// ---------- Funciones genéricas (internas, parametrizadas por rol interno) ----------

export const mostrarTodo=async() => {
    const [filas] = await pool.query(`
            SELECT e.id_empleado, e.sueldo, e.rol_interno, e.fingreso, e.estado, p.nombre, p.paterno, p.materno, p.fnacimiento, p.direccion, p.telefono, p.correo
            FROM empleado e
            INNER JOIN persona p ON p.id_persona = e.id_empleado
            where e.estado=1
        `)
    return filas;
}


const listarPorRol = async (rolInterno) => {
    const [filas] = await pool.execute(
        `${SELECT_EMPLEADO} WHERE e.rol_interno = ? AND e.estado = 1 ORDER BY p.paterno, p.nombre`,
        [rolInterno]
    );
    return filas;
};

const obtenerPorRolYId = async (rolInterno, id) => {
    const [filas] = await pool.execute(
        `${SELECT_EMPLEADO} WHERE e.id_empleado = ? AND e.rol_interno = ? AND e.estado = 1`,
        [id, rolInterno]
    );
    return filas[0] ?? null;
};

const crearPorRol = async (rolInterno, datos) => {
    const idEmpleado = await conTransaccion(async (conexion) => {
        const [persona] = await conexion.execute(
            `INSERT INTO persona (nombre, paterno, materno)
             VALUES (?, ?, ?)`,
            [
                datos.nombre,
                datos.paterno || null,
                datos.materno || null,
            ]
        );

        const [empleado] = await conexion.execute(
            `INSERT INTO empleado (id_empleado, sueldo, rol_interno, estado)
             VALUES (?, ?, ?, ?)`,
            [persona.insertId, datos.sueldo, rolInterno, 1]
        );
        return empleado.insertId;
    });

    return obtenerPorRolYId(rolInterno, idEmpleado);
};

const actualizarPorRol = async (rolInterno, id, datos) => {
    const existe = await conTransaccion(async (conexion) => {
        const [filas] = await conexion.execute(
            `SELECT id_persona FROM empleado WHERE id_empleado = ? AND rol_interno = ? AND estado = 1 FOR UPDATE`,
            [id, rolInterno]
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
                filas[0].id_persona,
            ]
        );

        await conexion.execute(
            `UPDATE empleado SET sueldo = ?, fingreso = ? WHERE id_empleado = ?`,
            [datos.sueldo, datos.fingreso, id]
        );
        return true;
    });

    return existe ? obtenerPorRolYId(rolInterno, id) : null;
};

// Eliminación lógica
const eliminarPorRol = async (rolInterno, id) => {
    const [resultado] = await pool.execute(
        `UPDATE empleado SET estado = 0 WHERE id_empleado = ? AND rol_interno = ? AND estado = 1`,
        [id, rolInterno]
    );
    return resultado.affectedRows > 0;
};

// -- metodos par consultas acerca del negocio

const calcularSueldosEmpleados = async () => {
    const [filas] = await pool.execute(
        `
        SELECT 
            SUM(e.sueldo) AS total_sueldo,
            COUNT(*) AS num_emp
        FROM persona p 
        JOIN empleado e ON p.id_persona = e.id_empleado;
        `
    );
    return filas;
};

export const elimina = async (id) => {
    const [resultado] = await pool.execute(
        `UPDATE empleado SET estado = 0 WHERE id_empleado = ? AND estado = 1`,
        [id]
    );
    return resultado;
};


// ---------- Métodos específicos por rol interno ----------

export const empleadoModelo = {
    // DELIVERY
    listarDeliverys: () => listarPorRol(ROLES_EMPLEADO.DELIVERY),
    obtenerDeliveryPorId: (id) => obtenerPorRolYId(ROLES_EMPLEADO.DELIVERY, id),
    crearDelivery: (datos) => crearPorRol(ROLES_EMPLEADO.DELIVERY, datos),
    actualizarDelivery: (id, datos) => actualizarPorRol(ROLES_EMPLEADO.DELIVERY, id, datos),
    eliminarDelivery: (id) => eliminarPorRol(ROLES_EMPLEADO.DELIVERY, id),

    // COCINERO
    listarCocineros: () => listarPorRol(ROLES_EMPLEADO.COCINERO),
    obtenerCocineroPorId: (id) => obtenerPorRolYId(ROLES_EMPLEADO.COCINERO, id),
    crearCocinero: (datos) => crearPorRol(ROLES_EMPLEADO.COCINERO, datos),
    actualizarCocinero: (id, datos) => actualizarPorRol(ROLES_EMPLEADO.COCINERO, id, datos),
    eliminarCocinero: (id) => eliminarPorRol(ROLES_EMPLEADO.COCINERO, id),

    // MESERO
    listarMeseros: () => listarPorRol(ROLES_EMPLEADO.MESERO),
    obtenerMeseroPorId: (id) => obtenerPorRolYId(ROLES_EMPLEADO.MESERO, id),
    crearMesero: (datos) => crearPorRol(ROLES_EMPLEADO.MESERO, datos),
    actualizarMesero: (id, datos) => actualizarPorRol(ROLES_EMPLEADO.MESERO, id, datos),
    eliminarMesero: (id) => eliminarPorRol(ROLES_EMPLEADO.MESERO, id),

    // CAJERO
    listarCajeros: () => listarPorRol(ROLES_EMPLEADO.CAJERO),
    obtenerCajeroPorId: (id) => obtenerPorRolYId(ROLES_EMPLEADO.CAJERO, id),
    crearCajero: (datos) => crearPorRol(ROLES_EMPLEADO.CAJERO, datos),
    actualizarCajero: (id, datos) => actualizarPorRol(ROLES_EMPLEADO.CAJERO, id, datos),
    eliminarCajero: (id) => eliminarPorRol(ROLES_EMPLEADO.CAJERO, id),

    // CONSULTAS
    calcularGastosEmpleados: ()=>calcularSueldosEmpleados()
};
