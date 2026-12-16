import { Router } from 'express';
import {
    listarCompras,
    listarComprasPresenciales,
    listarPagosPorCompra,
    listarVentas,
    obtenerCompraPorId,
    crearCompra,
    actualizarCompra,
    eliminarCompra,
    calcularIngresosTotales,
    calcularGastosTotales,
    calcularIngresos,
    comprasDeCliente
} from '../controladores/compraControlador.js';
import {
    validarIdCompra,
    validarCrearCompra,
    validarActualizarCompra,
} from '../validadores/compraValidador.js';

export const compraRutas = Router();

compraRutas.get('/', listarCompras);
// Debe ir antes de '/:id' para que 'presenciales' no se interprete como un id
compraRutas.get('/presenciales', listarComprasPresenciales);
compraRutas.get('/ingresos', calcularIngresosTotales)
compraRutas.get('/gastos', calcularGastosTotales)
compraRutas.get('/ingresosCategorias', calcularIngresos)
compraRutas.get('/pagos', listarPagosPorCompra);
compraRutas.get('/ventas', listarVentas);
compraRutas.get('/cliente/:id', comprasDeCliente);
compraRutas.get('/:id', validarIdCompra, obtenerCompraPorId);
compraRutas.post('/', validarCrearCompra, crearCompra);
compraRutas.put('/:id', validarActualizarCompra, actualizarCompra);
compraRutas.delete('/:id', validarIdCompra, eliminarCompra);