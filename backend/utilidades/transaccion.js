import { pool } from '../config/bd.js';

// Ejecuta `callback(conexion)` dentro de una transacción (commit / rollback automáticos)
export const conTransaccion = async (callback) => {
    const conexion = await pool.getConnection();
    try {
        await conexion.beginTransaction();
        const resultado = await callback(conexion);
        await conexion.commit();
        return resultado;
    } catch (error) {
        await conexion.rollback();
        throw error;
    } finally {
        conexion.release();
    }
};

export const conTransaccion2 = async (callback) => {
    const conexion = await pool.getConnection();
    try {
        await conexion.beginTransaction();
        const resultado = await callback(conexion);
        await conexion.commit();
        return resultado;
    } catch (error) {
        await conexion.rollback();
        throw error;
    } finally {
        conexion.release();
    }
};
