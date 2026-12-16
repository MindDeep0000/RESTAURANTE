import { compraModelo } from '../modelos/compraModelo.js';
import { manejarError2 } from '../utilidades/manejarError.js';

export async function listarCompras(req, res) {
    try {
        const resultado = await compraModelo.listar();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function listarComprasPresenciales(req, res) {
    try {
        const resultado = await compraModelo.listarPresenciales();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

// -- calculos matematicos y estadisticos

export async function calcularGastosTotales(req, res) {
    try {
        const [resultado ]  = await compraModelo.consultarGastosTotales();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function calcularIngresosTotales(req, res) {
    try {
        const [resultado ]  = await compraModelo.consultarIngresosTotales();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function calcularIngresos(req, res) {
    try {
        const resultado   = await compraModelo.consultarIngresos();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}


export async function obtenerCompraPorId(req, res) {
    try {
        const resultado = await compraModelo.obtenerPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Compra no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function crearCompra(req, res) {
    try {
        const resultado = await compraModelo.crear(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function actualizarCompra(req, res) {
    try {
        const resultado = await compraModelo.actualizar(req.params.id, req.body);
        if (!resultado) {
            return res.status(404).json({ mensaje: 'Compra no encontrada' });
        }
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function eliminarCompra(req, res) {
    try {
        const eliminado = await compraModelo.eliminar(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Compra no encontrada' });
        }
        res.json({ mensaje: 'Compra eliminada correctamente' });
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function listarPagosPorCompra(req, res) {
    try {
        const resultado = await compraModelo.listarPagosPorCompra();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function listarVentas(req, res) {
    try {
        const resultado = await compraModelo.listarVentas();
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}

export async function comprasDeCliente(req, res) {
    try {
        const resultado  = await compraModelo.comprasIdCliente(req.params.id);
        res.json(resultado);
    } catch (error) {
        manejarError2(res, error);
    }
}
