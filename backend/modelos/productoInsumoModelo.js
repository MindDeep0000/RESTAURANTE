import { pool } from '../config/bd.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

const SELECT_PRODUCTO_INSUMO = `
    SELECT pi.id_producto, p.nombre AS producto,
           pi.id_insumo, i.nombre AS insumo,
           pi.cantidad
    FROM producto_insumo pi
    INNER JOIN producto p ON p.id_producto = pi.id_producto
    INNER JOIN insumo i ON i.id_insumo = pi.id_insumo`;

async function verificarProducto(idProducto) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM producto WHERE id_producto = ? AND disponible = 1',
        [idProducto]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El producto no existe o no está disponible', 400);
    }
}

async function verificarInsumo(idInsumo) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM insumo WHERE id_insumo = ? AND disponible = 1',
        [idInsumo]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El insumo no existe o no está disponible', 400);
    }
}

async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_INSUMO}
         WHERE p.disponible = 1 AND i.disponible = 1
         ORDER BY p.nombre, i.nombre`
    );
    return filas;
}

// Insumos que lleva un producto
async function listarPorProducto(idProducto) {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_INSUMO}
         WHERE pi.id_producto = ? AND p.disponible = 1 AND i.disponible = 1
         ORDER BY i.nombre`,
        [idProducto]
    );
    return filas;
}

async function obtenerPorIds(idProducto, idInsumo) {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_INSUMO} WHERE pi.id_producto = ? AND pi.id_insumo = ?`,
        [idProducto, idInsumo]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
    await verificarProducto(datos.id_producto);
    await verificarInsumo(datos.id_insumo);

    const existente = await obtenerPorIds(datos.id_producto, datos.id_insumo);
    if (existente) {
        throw new ErrorNegocio('El producto ya tiene asignado ese insumo', 409);
    }

    await pool.execute(
        'INSERT INTO producto_insumo (id_producto, id_insumo, cantidad) VALUES (?, ?, ?)',
        [datos.id_producto, datos.id_insumo, datos.cantidad]
    );
    return obtenerPorIds(datos.id_producto, datos.id_insumo);
}

// Solo se puede cambiar la cantidad
async function actualizar(idProducto, idInsumo, datos) {
    const existente = await obtenerPorIds(idProducto, idInsumo);
    if (!existente) {
        return null;
    }

    await pool.execute(
        'UPDATE producto_insumo SET cantidad = ? WHERE id_producto = ? AND id_insumo = ?',
        [datos.cantidad, idProducto, idInsumo]
    );
    return obtenerPorIds(idProducto, idInsumo);
}

// Quita el insumo del producto (la tabla no tiene `estado`, la baja es física)
async function eliminar(idProducto, idInsumo) {
    const [resultado] = await pool.execute(
        'DELETE FROM producto_insumo WHERE id_producto = ? AND id_insumo = ?',
        [idProducto, idInsumo]
    );
    return resultado.affectedRows > 0;
}

export const productoInsumoModelo = { listar, listarPorProducto, obtenerPorIds, crear, actualizar, eliminar };