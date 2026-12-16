import { pool } from '../config/bd.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

// cantidad_insumos: cuántos insumos (disponibles) tiene el producto en su receta (se_cocina)
const SELECT_PRODUCTO = `
    SELECT p.id_producto, c.id_categoria, p.nombre, p.descripcion, p.precio, p.disponible, p.url_imagen, c.nombre as categoria,
           (SELECT COUNT(*)
            FROM producto_insumo pi
            INNER JOIN insumo i ON i.id_insumo = pi.id_insumo
            WHERE pi.id_producto = p.id_producto AND i.disponible = 1) AS cantidad_insumos
    FROM producto p join categoria c on p.id_categoria = c.id_categoria`;

async function verificarCategoria(idCategoria) {
    const [filas] = await pool.execute(
        'SELECT 1 FROM categoria WHERE id_categoria = ? AND estado = 1',
        [idCategoria]
    );
    if (filas.length === 0) {
        throw new ErrorNegocio('La categoría no existe o está inactiva', 400);
    }
}

// Listado normal
async function listar() {
    const [filas] = await pool.execute(
        `SELECT p.id_producto, c.id_categoria, p.nombre, p.descripcion, p.precio, p.disponible, p.url_imagen, c.nombre as categoria
        FROM producto p join categoria c on p.id_categoria = c.id_categoria`
    );
    return filas;
}

// Productos con su promoción: nombre, descripción y descuento.
// Solo promociones activas y vigentes hoy. Un producto con varias promociones sale en varias filas.
async function listarConPromocion() {
    const [filas] = await pool.execute(
        `SELECT p.id_producto, p.nombre, p.descripcion, p.precio,
                pr.id_promocion, pr.nombre AS promocion, pr.descuento, p.url_imagen
         FROM producto p
         INNER JOIN producto_promocion pp ON pp.id_producto = p.id_producto
         INNER JOIN promocion pr ON pr.id_promocion = pp.id_promocion
         WHERE p.disponible = 1
           AND pr.estado = 1
           AND CURDATE() BETWEEN pr.fechaini AND pr.fechafin
         ORDER BY p.nombre, pr.descuento DESC
         limit 3`
    );
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await pool.execute(
        `${SELECT_PRODUCTO} WHERE p.id_producto = ? AND p.disponible = 1`,
        [id]
    );
    return filas[0] ?? null;
}

async function noObtenerPorId(id) {
    const [filas] = await pool.execute(
        `select * from producto p
        WHERE p.id_producto = ?`,   
        [id]
    );
    return filas[0];
}

async function crear(datos) {
    await verificarCategoria(datos.id_categoria);
    console.log('antes del error')
    const [resultado] = await pool.execute(
        'INSERT INTO producto (id_categoria, nombre, descripcion, precio, url_imagen) VALUES (?, ?, ?, ?, ?)',
        [datos.id_categoria, datos.nombre, datos.descripcion, datos.precio, datos.url_imagen]
    );

    console.log(resultado)
    return obtenerPorId(resultado.insertId);
}

async function actualizar(id, datos) {
    const existente = await noObtenerPorId(id);
    console.log('e', existente)
    console.log('d', datos)
    if (!existente) {
        return null;
    }


    await pool.execute(
        'UPDATE producto SET id_categoria = ?, nombre = ?, descripcion = ?, precio = ? , disponible=? WHERE id_producto = ?',
        [datos.id_categoria, datos.nombre, datos.descripcion || null, datos.precio, datos.disponible, id]
    );
    return noObtenerPorId(id);
}

// Eliminación lógica
async function eliminar(id) {
    const [resultado] = await pool.execute(
        'UPDATE producto SET disponible = 0 WHERE id_producto = ? AND disponible = 1',
        [id]
    );
    return resultado.affectedRows > 0;
}

// Productos disponibles de una categoría
async function listarPorCategoria() {
    const [filas] = await pool.execute(
        `SELECT c.id_categoria, c.nombre as categoria
        FROM categoria c`
    );
    return filas;
}

// Calificaciones: qué usuario calificó qué producto, con sus estrellas y reseña
async function listarCalificaciones() {
    const [filas] = await pool.execute(
        `SELECT ca.id_usuario,
                u.nickname,
                ca.id_producto,
                p.nombre AS producto,
                ca.estrellas,
                ca.resena
         FROM calificacion ca
         INNER JOIN usuario u ON u.id_usuario = ca.id_usuario
         INNER JOIN producto p ON p.id_producto = ca.id_producto
         ORDER BY p.nombre, ca.estrellas DESC`
    );
    return filas;
}

async function listarConCategoria() {
    const [filas] = await pool.execute(
        `SELECT p.id_producto, C.nombre as categoria, p.nombre, p.descripcion, p.precio, p.disponible, p.url_imagen
         from producto P join categoria C on p.id_categoria = C.id_categoria
         where p.disponible=1`
    );
    return filas;
}

export const productoModelo = { listar, listarConPromocion, listarPorCategoria, listarConCategoria,listarCalificaciones, obtenerPorId, crear, actualizar, eliminar, noObtenerPorId };

//export const productoModelo = { listar, listarConPromocion, listarPorCategoria, obtenerPorId, crear, actualizar, eliminar };