import { pool } from '../config/bd.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

// Tabla detalle_compra (relación INCLUYE): qué productos lleva cada compra y en qué cantidad
const SELECT_DETALLE = `
    SELECT dc.id_compra, dc.id_producto,
           p.nombre AS producto, p.precio,
           dc.cantidad,
           (p.precio * dc.cantidad) AS subtotal
    FROM detalle_compra dc
    INNER JOIN producto p ON p.id_producto = dc.id_producto`;

async function verificarCompra(idCompra) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM compra WHERE id_compra = ?',
        [idCompra]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('La compra no existe', 400);
    }
}

async function verificarProducto(idProducto) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM producto WHERE id_producto = ? AND disponible = 1',
        [idProducto]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El producto no existe o no está disponible', 400);
    }
}

async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_DETALLE} ORDER BY dc.id_compra DESC, p.nombre`
    );
    return filas;
}

// Productos de una compra
async function listarPorCompra(idCompra) {
    const [filas] = await pool.execute(
        `${SELECT_DETALLE} WHERE dc.id_compra = ? ORDER BY p.nombre`,
        [idCompra]
    );
    return filas;
}

async function obtenerPorIds(idCompra, idProducto) {
    const [filas] = await pool.execute(
        `${SELECT_DETALLE} WHERE dc.id_compra = ? AND dc.id_producto = ?`,
        [idCompra, idProducto]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
    await verificarCompra(datos.id_compra);
    await verificarProducto(datos.id_producto);

    await pool.execute(
        'INSERT INTO detalle_compra (id_compra, id_producto, cantidad) VALUES (?, ?, ?)',
        [datos.id_compra, datos.id_producto, datos.cantidad]
    );
    return obtenerPorIds(datos.id_compra, datos.id_producto);
}

// Solo se puede cambiar la cantidad
async function actualizar(idCompra, idProducto, datos) {
    const existente = await obtenerPorIds(idCompra, idProducto);
    if (!existente) {
        return null;
    }

    await pool.execute(
        'UPDATE detalle_compra SET cantidad = ? WHERE id_compra = ? AND id_producto = ?',
        [datos.cantidad, idCompra, idProducto]
    );
    return obtenerPorIds(idCompra, idProducto);
}

// Quita el producto de la compra (la tabla no tiene `estado`, la baja es física)
async function eliminar(idCompra, idProducto) {
    const [resultado] = await pool.execute(
        'DELETE FROM detalle_compra WHERE id_compra = ? AND id_producto = ?',
        [idCompra, idProducto]
    );
    return resultado.affectedRows > 0;
}

export const detalleCompraModelo = { listar, listarPorCompra, obtenerPorIds, crear, actualizar, eliminar };