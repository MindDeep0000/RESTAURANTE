import { pool } from '../config/bd.js';
import { calcularIngresos } from '../controladores/compraControlador.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';
import { ROLES_EMPLEADO } from '../utilidades/roles.js';

const MODALIDAD_PRESENCIAL = 'presencial';
const MODALIDAD_DELIVERY = 'delivery';

// Muestra la compra con el usuario que la realizó (id y nickname).
// Los datos de entrega (direccion, hsalida, hentrega) y el nombre del delivery
// solo aparecen si la compra fue entregada por un empleado con rol 'delivery'.
// En las demás compras esas columnas salen en NULL.
const SELECT_COMPRA = `
    SELECT c.id_compra,
           DATE_FORMAT(c.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_hora,
           c.modalidad,
           c.id_usuario,
           u.nickname,
           e.id_empleado,
           NULLIF(CONCAT_WS(' ', pe.nombre, pe.paterno, pe.materno), '') AS delivery,
           c.direccion,
           DATE_FORMAT(c.hsalida, '%Y-%m-%d %H:%i:%s') AS hsalida,
           DATE_FORMAT(c.hentrega, '%Y-%m-%d %H:%i:%s') AS hentrega
    FROM compra c
    INNER JOIN usuario u ON u.id_usuario = c.id_usuario
    LEFT JOIN empleado e ON e.id_empleado = c.id_empleado
                        AND e.rol_interno = '${ROLES_EMPLEADO.DELIVERY}'
    LEFT JOIN persona pe ON pe.id_persona = e.id_empleado`;

// Revisa que el usuario exista y esté activo
async function verificarUsuario(idUsuario) {
    const [filas] = await pool.execute(
        "SELECT 1 FROM usuario WHERE id_usuario = ? AND estado = 1 AND rol='cliente'",
        [idUsuario]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El usuario no existe o está inactivo', 400);
    }
}

// Revisa que el empleado exista, esté activo y sea delivery
async function verificarDelivery(idEmpleado) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM empleado WHERE id_empleado = ? AND rol_interno = ? AND estado = 1',
        [idEmpleado, ROLES_EMPLEADO.DELIVERY]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El empleado no existe, está inactivo o no es delivery', 400);
    }
}

// Si la compra es presencial, no lleva datos de entrega
function datosEntrega(datos) {
    if (datos.modalidad === MODALIDAD_DELIVERY) {
        return {
            id_empleado: datos.id_empleado,
            direccion: datos.direccion,
            hsalida: datos.hsalida || null,
            hentrega: datos.hentrega || null,
        };
    }
    return { id_empleado: null, direccion: null, hsalida: null, hentrega: null };
}

// Todas las compras (con datos de entrega solo las de delivery)
async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_COMPRA} ORDER BY c.fecha_hora DESC, c.id_compra DESC`
    );
    return filas;
}

// Solo las compras hechas de manera presencial
async function listarPresenciales() {
    const [filas] = await pool.execute(
        `${SELECT_COMPRA} WHERE c.modalidad = ? ORDER BY c.fecha_hora DESC, c.id_compra DESC`,
        [MODALIDAD_PRESENCIAL]
    );
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await pool.execute(
        `${SELECT_COMPRA} WHERE c.id_compra = ?`,
        [id]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
     await verificarUsuario(datos.id_usuario);

    const entrega = datosEntrega(datos);
    if (datos.modalidad === MODALIDAD_DELIVERY) {
        await verificarDelivery(entrega.id_empleado);
    }

    const [resultado] = await pool.execute(
        `INSERT INTO compra (id_usuario, modalidad, id_empleado, direccion, hsalida, hentrega)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [datos.id_usuario, datos.modalidad, entrega.id_empleado, entrega.direccion, entrega.hsalida, entrega.hentrega]
    );
    return obtenerPorId(resultado.insertId);
}

// El usuario que realizó la compra no se puede cambiar
async function actualizar(id, datos) {
    const existente = await obtenerPorId(id);
    if (!existente) {
        return null;
    }

    const entrega = datosEntrega(datos);
    if (datos.modalidad === MODALIDAD_DELIVERY) {
        await verificarDelivery(entrega.id_empleado);
    }

    await pool.execute(
        `UPDATE compra
         SET modalidad = ?, id_empleado = ?, direccion = ?, hsalida = ?, hentrega = ?
         WHERE id_compra = ?`,
        [datos.modalidad, entrega.id_empleado, entrega.direccion, entrega.hsalida, entrega.hentrega, id]
    );
    return obtenerPorId(id);
}

// La tabla compra no tiene columna `estado`, por eso la baja es física
async function eliminar(id) {
    const [resultado] = await pool.execute(
        'DELETE FROM compra WHERE id_compra = ?',
        [id]
    );
    return resultado.affectedRows > 0;
}

// Pago de cada compra, más la suma, el promedio y la cantidad de compras.
// Las compras que todavía no tienen pago salen con los datos del pago en NULL.
async function listarPagosPorCompra() {
    const [pagos] = await pool.execute(
        `SELECT c.id_compra,
                DATE_FORMAT(c.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_compra,
                c.modalidad,
                c.id_usuario,
                u.nickname,
                p.id_pago,
                p.metodo,
                p.monto,
                DATE_FORMAT(p.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_pago
         FROM compra c
         INNER JOIN usuario u ON u.id_usuario = c.id_usuario
         LEFT JOIN pago p ON p.id_compra = c.id_compra
         ORDER BY c.fecha_hora DESC, c.id_compra DESC`
    );

    const [totales] = await pool.execute(
        `SELECT COUNT(c.id_compra) AS cantidad_compras,
                COALESCE(SUM(p.monto), 0) AS suma,
                COALESCE(ROUND(AVG(p.monto), 2), 0) AS promedio
         FROM compra c
         LEFT JOIN pago p ON p.id_compra = c.id_compra`
    );

    return {
        cantidad_compras: totales[0].cantidad_compras,
        suma: totales[0].suma,
        promedio: totales[0].promedio,
        pagos: pagos,
    };
}

// Ventas realizadas: un producto vendido por fila, con su compra y su subtotal
async function listarVentas() {
    const [filas] = await pool.execute(
        `SELECT c.id_compra,
                DATE_FORMAT(c.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_compra,
                c.id_usuario,
                u.nickname,
                dc.id_producto,
                p.nombre AS producto,
                p.precio,
                dc.cantidad,
                (p.precio * dc.cantidad) AS subtotal
         FROM detalle_compra dc
         INNER JOIN compra c ON c.id_compra = dc.id_compra
         INNER JOIN usuario u ON u.id_usuario = c.id_usuario
         INNER JOIN producto p ON p.id_producto = dc.id_producto
         ORDER BY c.fecha_hora DESC, c.id_compra DESC, p.nombre`
    );
    return filas;
}


// -- OPERACIONES DE CONSULTAS QUE VE EL ADMINISTRADOR

// consultar el total de ingresos
async function consultarIngresosTotales() {
    const [filas] = await pool.execute(
        `
        select sum(producto) as total
        from (  select c.id_compra, (d.cantidad * p.precio) as producto 
		        from compra c join detalle_compra d on c.id_compra=d.id_compra
                                join producto p on d.id_producto=p.id_producto
                group by c.id_compra
                order by c.id_compra) as SUB
        `
    );
    return filas;
}

async function consultarIngresos() {
    const [filas] = await pool.execute(
        `
        SELECT 
            lower(c.nombre) as nombreCategoria, 
            COALESCE(SUM(p.precio * d.cantidad), 0) AS totalComprado
        FROM categoria c
        LEFT JOIN producto p ON c.id_categoria = p.id_categoria
        LEFT JOIN detalle_compra d ON p.id_producto = d.id_producto
        LEFT JOIN compra cm ON d.id_compra = cm.id_compra
        GROUP BY c.nombre;
        `
    );
    return filas;
}

// consultar gastos totales

async function consultarGastosTotales() {
    const [filas] = await pool.execute(
        `
            select sum(precio) as totalGastos
            from (select i.id_insumo, sum(total * precio) as precio
                from insumo i join entrada_insumo e on i.id_insumo = e.id_insumo
                group by i.id_insumo) as temp
        `
    );
    return filas;
}

async function comprasIdCliente(id){
    const [filas] = await pool.execute(
        `
            select d.id_detalle as nroCompra, p.nombre as producto, (p.precio*d.cantidad) as precioTotal, d.cantidad, cm.fecha_hora
            from usuario u join compra cm on u.id_usuario = cm.id_usuario
                        join detalle_compra d on cm.id_compra = d.id_compra
                        join producto p on p.id_producto = d.id_producto
            where u.id_usuario = ?
            and u.rol = 'cliente'
            and u.estado = 1
            order by d.id_detalle
        `, [id]
    );
    return filas;
}

export const compraModelo = { 
    listar, listarPresenciales, 
    listarPagosPorCompra, listarVentas, 
    obtenerPorId, crear, actualizar, 
    eliminar, consultarIngresosTotales, 
    consultarGastosTotales,
    consultarIngresos,
    comprasIdCliente};