import { empleadoModelo } from '../modelos/empleadoModelo.js';
import { mostrarTodo } from '../modelos/empleadoModelo.js';
import { manejarError } from '../utilidades/manejarError.js';
import { elimina } from '../modelos/empleadoModelo.js';

const listar = (metodoModelo) => async (req, res) => {
    try {
        const resultado = await metodoModelo();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const consultarSueldosEmpleados = (metodoModelo) => async (req, res) => {
    try {
        const [resultado]  = await metodoModelo();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};


const obtenerPorId = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.params.id);
        if (!resultado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const crear = (metodoModelo) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const actualizar = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const resultado = await metodoModelo(req.params.id, req.body);
        if (!resultado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
};

const eliminar = (metodoModelo, etiqueta) => async (req, res) => {
    try {
        const eliminado = await metodoModelo(req.params.id);
        if (!eliminado) return res.status(404).json({ mensaje: `${etiqueta} no encontrado` });
        res.json({ mensaje: `${etiqueta} eliminado correctamente` });
    } catch (error) {
        manejarError(res, error);
    }
};

export const listarTodo= async (req, res) => {
    try {
        const resultado = await mostrarTodo();
        res.json(resultado);
    } catch (error) {
        manejarError(res, error);
    }
}

// ---------- DELIVERY ----------
export const listarDeliverys = listar(empleadoModelo.listarDeliverys);
export const obtenerDeliveryPorId = obtenerPorId(empleadoModelo.obtenerDeliveryPorId, 'Delivery');
export const crearDelivery = crear(empleadoModelo.crearDelivery);
export const actualizarDelivery = actualizar(empleadoModelo.actualizarDelivery, 'Delivery');
export const eliminarDelivery = eliminar(empleadoModelo.eliminarDelivery, 'Delivery');

// ---------- COCINERO ----------
export const listarCocineros = listar(empleadoModelo.listarCocineros);
export const obtenerCocineroPorId = obtenerPorId(empleadoModelo.obtenerCocineroPorId, 'Cocinero');
export const crearCocinero = crear(empleadoModelo.crearCocinero);
export const actualizarCocinero = actualizar(empleadoModelo.actualizarCocinero, 'Cocinero');
export const eliminarCocinero = eliminar(empleadoModelo.eliminarCocinero, 'Cocinero');

// ---------- MESERO ----------
export const listarMeseros = listar(empleadoModelo.listarMeseros);
export const obtenerMeseroPorId = obtenerPorId(empleadoModelo.obtenerMeseroPorId, 'Mesero');
export const crearMesero = crear(empleadoModelo.crearMesero);
export const actualizarMesero = actualizar(empleadoModelo.actualizarMesero, 'Mesero');
export const eliminarMesero = eliminar(empleadoModelo.eliminarMesero, 'Mesero');

// ---------- CAJERO ----------
export const listarCajeros = listar(empleadoModelo.listarCajeros);
export const obtenerCajeroPorId = obtenerPorId(empleadoModelo.obtenerCajeroPorId, 'Cajero');
export const crearCajero = crear(empleadoModelo.crearCajero);
export const actualizarCajero = actualizar(empleadoModelo.actualizarCajero, 'Cajero');
export const eliminarCajero = eliminar(empleadoModelo.eliminarCajero, 'Cajero');

//----------- CONSULTA DE DATOS
export const datosEmpleados = consultarSueldosEmpleados(empleadoModelo.calcularGastosEmpleados);

export const eliminarEmpleado = async(req, res) => {
    try {
        const valorEliminado = await elimina(req.params.id);
        res.json(valorEliminado)
    } catch (error) {
        console.error(error)
    }
}
