import { pool } from '../config/bd.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

const SELECT_PRODUCTO_PROMOCION = `
    SELECT pp.id_producto, p.nombre AS producto,
           pp.id_promocion, pr.nombre AS promocion, pr.descuento
    FROM producto_promocion pp
    INNER JOIN producto p ON p.id_producto = pp.id_producto
    INNER JOIN promocion pr ON pr.id_promocion = pp.id_promocion`;

async function verificarProducto(idProducto) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM producto WHERE id_producto = ? AND disponible = 1',
        [idProducto]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('El producto no existe o no está disponible', 400);
    }
}

async function verificarPromocion(idPromocion) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM promocion WHERE id_promocion = ? AND estado = 1',
        [idPromocion]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('La promoción no existe o está inactiva', 400);
    }
}

async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_PROMOCION}
         WHERE p.disponible = 1 AND pr.estado = 1
         ORDER BY p.nombre, pr.nombre`
    );
    return filas;
}

// Promociones que tiene un producto
async function listarPorProducto(idProducto) {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_PROMOCION}
         WHERE pp.id_producto = ? AND p.disponible = 1 AND pr.estado = 1
         ORDER BY pr.nombre`,
        [idProducto]
    );
    return filas;
}

async function obtenerPorIds(idProducto, idPromocion) {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO_PROMOCION} WHERE pp.id_producto = ? AND pp.id_promocion = ?`,
        [idProducto, idPromocion]
    );
    return filas[0] ?? null;
}

async function crear(datos) {
    await verificarProducto(datos.id_producto);
    await verificarPromocion(datos.id_promocion);

    const existente = await obtenerPorIds(datos.id_producto, datos.id_promocion);
    if (existente) {
        throw new ErrorNegocio('El producto ya tiene asignada esa promoción', 409);
    }

    await pool.execute(
        'INSERT INTO producto_promocion (id_producto, id_promocion) VALUES (?, ?)',
        [datos.id_producto, datos.id_promocion]
    );
    return obtenerPorIds(datos.id_producto, datos.id_promocion);
}

// Quita la promoción del producto (la relación no tiene `estado`, la baja es física)
async function eliminar(idProducto, idPromocion) {
    const [resultado] = await pool.execute(
        'DELETE FROM producto_promocion WHERE id_producto = ? AND id_promocion = ?',
        [idProducto, idPromocion]
    );
    return resultado.affectedRows > 0;
}

export const productoPromocionModelo = { listar, listarPorProducto, obtenerPorIds, crear, eliminar };