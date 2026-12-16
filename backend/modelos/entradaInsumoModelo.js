import { pool } from '../config/bd.js';
import { conTransaccion2 } from '../utilidades/transaccion.js';
import { ErrorNegocio } from '../utilidades/ErrorNegocio.js';

const SELECT_ENTRADA = `
    SELECT e.id_entrada, e.id_insumo, i.nombre AS insumo,
           DATE_FORMAT(e.fecha, '%Y-%m-%d') AS fecha,
           e.total
    FROM entrada_insumo e
    INNER JOIN insumo i ON i.id_insumo = e.id_insumo`;

// Redondea a 2 decimales (el stock es DECIMAL(10,2))
function redondear(numero) {
    return Math.round(numero * 100) / 100;
}

async function listar() {
    const [filas] = await pool.execute(
        `${SELECT_ENTRADA} WHERE e.disponible = 1 ORDER BY e.fecha DESC, e.id_entrada DESC`
    );
    return filas;
}

async function listarPorInsumo(idInsumo) {
    const [filas] = await pool.execute(
        `${SELECT_ENTRADA} WHERE e.disponible = 1 AND e.id_insumo = ?
         ORDER BY e.fecha DESC, e.id_entrada DESC`,
        [idInsumo]
    );
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await pool.execute(
        `${SELECT_ENTRADA} WHERE e.id_entrada = ? AND e.disponible = 1`,
        [id]
    );
    return filas[0] ?? null;
}

// Registrar una entrada SUMA la cantidad al stock del insumo
async function crear(datos) {
    const idEntrada = await conTransaccion2(async (conexion) => {
        const [insumos] = await conexion.execute(
            'SELECT stock FROM insumo WHERE id_insumo = ? AND disponible = 1 FOR UPDATE',
            [datos.id_insumo]
        );
        if (insumos.length === 0) {
            throw new ErrorNegocio('El insumo no existe o no está disponible', 400);
        }

        const [resultado] = await conexion.execute(
            'INSERT INTO entrada_insumo (id_insumo, fecha, cantidad) VALUES (?, ?, ?)',
            [datos.id_insumo, datos.fecha, datos.cantidad]
        );
        await conexion.execute(
            'UPDATE insumo SET stock = stock + ? WHERE id_insumo = ?',
            [datos.cantidad, datos.id_insumo]
        );
        return resultado.insertId;
    });

    return obtenerPorId(idEntrada);
}

// Cambiar la cantidad ajusta el stock con la diferencia. El insumo no se puede cambiar.
async function actualizar(id, datos) {
    const existe = await conTransaccion2(async (conexion) => {
        const [entradas] = await conexion.execute(
            'SELECT id_insumo, cantidad FROM entrada_insumo WHERE id_entrada = ? AND disponible = 1 FOR UPDATE',
            [id]
        );
        if (entradas.length === 0) {
            return false;
        }
        const entrada = entradas[0];

        const [insumos] = await conexion.execute(
            'SELECT stock FROM insumo WHERE id_insumo = ? FOR UPDATE',
            [entrada.id_insumo]
        );

        const diferencia = redondear(Number(datos.cantidad) - Number(entrada.cantidad));
        const nuevoStock = redondear(Number(insumos[0].stock) + diferencia);
        if (nuevoStock < 0) {
            throw new ErrorNegocio('No se puede cambiar la cantidad: el stock del insumo quedaría negativo', 409);
        }

        await conexion.execute(
            'UPDATE entrada_insumo SET fecha = ?, cantidad = ? WHERE id_entrada = ?',
            [datos.fecha, datos.cantidad, id]
        );
        await conexion.execute(
            'UPDATE insumo SET stock = ? WHERE id_insumo = ?',
            [nuevoStock, entrada.id_insumo]
        );
        return true;
    });

    return existe ? obtenerPorId(id) : null;
}

// Eliminación lógica: se RESTA del stock la cantidad que se había sumado
async function eliminar(id) {
    return conTransaccion2(async (conexion) => {
        const [entradas] = await conexion.execute(
            'SELECT id_insumo, cantidad FROM entrada_insumo WHERE id_entrada = ? AND disponible = 1 FOR UPDATE',
            [id]
        );
        if (entradas.length === 0) {
            return false;
        }
        const entrada = entradas[0];

        const [insumos] = await conexion.execute(
            'SELECT stock FROM insumo WHERE id_insumo = ? FOR UPDATE',
            [entrada.id_insumo]
        );

        const nuevoStock = redondear(Number(insumos[0].stock) - Number(entrada.cantidad));
        if (nuevoStock < 0) {
            throw new ErrorNegocio('No se puede eliminar la entrada: parte de ese stock ya fue utilizado', 409);
        }

        await conexion.execute(
            'UPDATE entrada_insumo SET disponible = 0 WHERE id_entrada = ?',
            [id]
        );
        await conexion.execute(
            'UPDATE insumo SET stock = ? WHERE id_insumo = ?',
            [nuevoStock, entrada.id_insumo]
        );
        return true;
    });
}

export const entradaInsumoModelo = { listar, listarPorInsumo, obtenerPorId, crear, actualizar, eliminar };