import { ErrorNegocio } from './ErrorNegocio.js';

export const manejarError = (res, error) => {
    if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ mensaje: 'Ya existe un registro con esos datos (nickname o correo duplicado)' });
    }
    console.error("Error en backend:", {
        code: error.code,
        errno: error.errno,
        sqlMessage: error.sqlMessage,
        message: error.message,
    });
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
};

export const manejarError2 = (res, error) => {
    if (error instanceof ErrorNegocio) {
        return res.status(error.status).json({ mensaje: error.message });
    }
    if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ mensaje: 'Ya existe un registro con esos datos (valor duplicado)' });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({ mensaje: 'Uno de los registros referenciados no existe' });
    }
    if (error.code === 'ER_ROW_IS_REFERENCED_2' && error.sqlMessage?.includes('REFERENCES `compra`')) {
        return res.status(409).json({ mensaje: 'No se puede eliminar la compra porque tiene pago o detalle asociado' });
    }
    console.error(error);
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
};
