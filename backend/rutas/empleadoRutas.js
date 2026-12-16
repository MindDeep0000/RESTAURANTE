import { Router } from 'express';
import {
    listarDeliverys,
    obtenerDeliveryPorId,
    crearDelivery,
    actualizarDelivery,
    eliminarDelivery,
    listarCocineros,
    obtenerCocineroPorId,
    crearCocinero,
    actualizarCocinero,
    eliminarCocinero,
    listarMeseros,
    obtenerMeseroPorId,
    crearMesero,
    actualizarMesero,
    eliminarMesero,
    listarCajeros,
    obtenerCajeroPorId,
    crearCajero,
    actualizarCajero,
    eliminarCajero,
    datosEmpleados,
    listarTodo,
    eliminarEmpleado

} from '../controladores/empleadoControlador.js';


import {
    validarIdEmpleado,
    validarCrearEmpleado,
    validarActualizarEmpleado,
} from '../validadores/empleadoValidador.js';

export const empleadoRutas = Router();

empleadoRutas.get('/', listarTodo);

// ----- Deliverys -----
empleadoRutas.get('/deliverys', listarDeliverys);
empleadoRutas.get('/deliverys/:id', validarIdEmpleado, obtenerDeliveryPorId);
empleadoRutas.post('/deliverys', validarCrearEmpleado, crearDelivery);
empleadoRutas.put('/deliverys/:id', validarActualizarEmpleado, actualizarDelivery);
empleadoRutas.delete('/deliverys/:id', validarIdEmpleado, eliminarDelivery);

// ----- Cocineros -----
empleadoRutas.get('/cocineros', listarCocineros);
empleadoRutas.get('/cocineros/:id', validarIdEmpleado, obtenerCocineroPorId);
empleadoRutas.post('/cocineros', validarCrearEmpleado, crearCocinero);
empleadoRutas.put('/cocineros/:id', validarActualizarEmpleado, actualizarCocinero);
empleadoRutas.delete('/cocineros/:id', validarIdEmpleado, eliminarCocinero);

// ----- Meseros -----
empleadoRutas.get('/meseros', listarMeseros);
empleadoRutas.get('/meseros/:id', validarIdEmpleado, obtenerMeseroPorId);
empleadoRutas.post('/meseros', validarCrearEmpleado, crearMesero);
empleadoRutas.put('/meseros/:id', validarActualizarEmpleado, actualizarMesero);
empleadoRutas.delete('/meseros/:id', validarIdEmpleado, eliminarMesero);

// ----- Cajeros -----
empleadoRutas.get('/cajeros', listarCajeros);
empleadoRutas.get('/cajeros/:id', validarIdEmpleado, obtenerCajeroPorId);
empleadoRutas.post('/cajeros', validarCrearEmpleado, crearCajero);
empleadoRutas.put('/cajeros/:id', validarActualizarEmpleado, actualizarCajero);
empleadoRutas.delete('/cajeros/:id', validarIdEmpleado, eliminarCajero);





// ----- Gastos
empleadoRutas.get('/gastosEmpleados', datosEmpleados);

empleadoRutas.delete('/:id', eliminarEmpleado)