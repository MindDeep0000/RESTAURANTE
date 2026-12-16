import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

import chef from '../../public/images/EmpleadosLogos/chef.png';
import mesero from '../../public/images/EmpleadosLogos/waiter.png';
import delivery from '../../public/images/EmpleadosLogos/delivery-bike.png';
import admin from '../../public/images/EmpleadosLogos/admin.png';
import cajero from '../../public/images/EmpleadosLogos/cashier.png';
import { FaUserTie } from "react-icons/fa";



const API = 'https://restaurante-nwzo.onrender.com';

export default function Users() {
    const [empleados, setEmpleados] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [recargar, setRecargar] = useState(0);

    const [modal, setModal] = useState('');   // '' | 'agregar' | 'editar' | 'eliminar'
    const [tipo, setTipo] = useState('');     // 'empleado' | 'admin'
    const [seleccionado, setSeleccionado] = useState(null);
    const [form, setForm] = useState({});
    const [error, setError] = useState('');


    const roles = [
        {rol: 'cocinero', icono: chef},
        {rol: 'mesero', icono: mesero},
        {rol: 'delivery', icono: delivery},
        {rol: 'admin', icono: admin},
        {rol: 'cajero', icono: cajero},
    ];

    const obtenerIcono = (rol) => roles.find((item) => item.rol === rol?.toLowerCase())?.icono ?? FaUserTie;

    // Se vuelve a ejecutar cada vez que "recargar" cambia
    useEffect(() => {
        axios.get(`${API}/empleados`).then((res) => setEmpleados(res.data));
        axios.get(`${API}/usuarios/admins`).then((res) => setAdmins(res.data));
    }, [recargar]);

    const abrir = (nuevoModal, nuevoTipo, usuario = null) => {
        setModal(nuevoModal);
        setTipo(nuevoTipo);
        setSeleccionado(usuario);
        setForm(usuario ?? {});
        setError('');
    };

    const guardar = async (e) => {
        e.preventDefault();
        try {
            // AGREGAR EMPLEADO: la ruta depende del rol elegido en el select
            const sueldoNum = Number(form.sueldo);
            if (tipo === 'empleado' && modal === 'agregar') {
                try {
                    await axios.post(`https://restaurante-nwzo.onrender.com/empleados/${form.rol_interno}s`, {
                    ...form,
                    sueldo: sueldoNum,
                });
                } catch (error) {
                    console.error("Detalle 400:", error.response?.data || error.message); 
                }
            }

            if (tipo === 'empleado' && modal === 'editar') await axios.patch(`${API}/empleados/${seleccionado.id_empleado}`, form);
            if (tipo === 'admin' && modal === 'agregar') await axios.post   (`${API}/usuarios/admins`, form);
            if (tipo === 'admin' && modal === 'editar') await axios.patch(`${API}/usuarios/admins/${seleccionado.id_usuario}`, form);

            setModal('');
            setRecargar(recargar + 1);
        } catch (err) {
            setError('No se pudo guardar. Inténtalo de nuevo.');
        }
    };

    const eliminar = async () => {
        try {
            if (tipo === 'empleado') await axios.delete(`${API}/empleados/${seleccionado.id_empleado}`);
            if (tipo === 'admin') await axios.delete(`${API}/usuarios/admins/${seleccionado.id_usuario}`);

            setModal('');
            setRecargar(recargar + 1);
        } catch (err) {
            console.error(err);
            setError('No se pudo eliminar. Inténtalo de nuevo.');
        }
    };

    return (
        
        <>
            <div className="w-full h-26.25 bg-white"></div>

            {/* EMPLEADOS */}
            <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Directorio de Empleados</h1>
                <button
                    onClick={() => abrir('agregar', 'empleado')}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-md"
                >
                    <FaPlus className="w-4 h-4" /> Agregar Nuevo
                </button>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-16">
                {empleados.map((empleado) => {
                    const iconoRol  = obtenerIcono(empleado.rol_interno);
                    return (
                        <div key={empleado.id_empleado} className="bg-white rounded-2xl shadow-md p-4">
                        <img src={iconoRol} alt={empleado.rol} className="w-16 h-16" />
                        <h3 className="text-gray-900 font-bold text-lg">
                            {empleado.nombre} {empleado.paterno} {empleado.materno}
                        </h3>
                        <p className="text-amber-600 text-sm font-medium">{empleado.rol_interno}</p>
                        <p className="text-gray-600 text-sm">Salario: {empleado.sueldo}</p>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => abrir('editar', 'empleado', empleado)}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2.5 rounded-lg"
                                aria-label="Editar"
                            >
                                <FaEdit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => abrir('eliminar', 'empleado', empleado)}
                                className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-lg"
                                aria-label="Eliminar"
                            >
                                <FaTrash className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    )
                } )}
            </div>

            {/* ADMINISTRADORES */}
            <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Directorio de Administradores</h1>
                <button
                    onClick={() => abrir('agregar', 'admin')}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-md"
                >
                    <FaPlus className="w-4 h-4" /> Agregar Nuevo
                </button>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-16">
                {admins.map((admin) => 
                {
                    const iconoRol  = obtenerIcono(admin.rol);
                    return (
                    <div key={admin.id_usuario} className="bg-white rounded-2xl shadow-md p-4">
                        <img src={iconoRol} alt={admin.rol} className="w-16 h-16" />
                        <h3 className="text-gray-900 font-bold text-lg">{admin.nombre}</h3>
                        <p className="text-amber-600 text-sm font-medium">
                        {admin.es_principal ? "Administrador principal" : "Administrador normal"}
                        </p>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => abrir('eliminar', 'admin', admin)}
                                className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-lg"
                                aria-label="Eliminar"
                            >
                                <FaTrash className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )
                }
                )}
            </div>

            {/* MODAL AGREGAR / EDITAR */}
            {(modal === 'agregar' || modal === 'editar') && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setModal('')}
                >
                    <form
                        onSubmit={guardar}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4"
                    >
                        <h2 className="text-lg font-bold text-gray-900">
                            {modal === 'agregar' ? 'Agregar' : 'Editar'} {tipo}
                        </h2>

                        <input
                            placeholder="Nombre"
                            required
                            value={form.nombre ?? ''}
                            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        />

                        {tipo === 'empleado' && (
                            <>
                                <input
                                    placeholder="Apellido paterno"
                                    required
                                    value={form.paterno ?? ''}
                                    onChange={(e) => setForm({ ...form, paterno: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                                <input
                                    placeholder="Apellido materno (opcional)"
                                    value={form.materno ?? ''}
                                    onChange={(e) => setForm({ ...form, materno: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                                <select
                                    required
                                    value={form.rol_interno ?? ''}
                                    onChange={(e) => setForm({ ...form, rol_interno: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                >
                                    <option value="">Selecciona un rol</option>
                                    <option value="delivery">delivery</option>
                                    <option value="cocinero">cocinero</option>
                                    <option value="mesero">mesero</option>
                                    <option value="cajero">cajero</option>
                                </select>
                                <input
                                    type="number"
                                    placeholder="Salario"
                                    required
                                    value={form.sueldo ?? ''}
                                    onChange={(e) => setForm({ ...form, sueldo: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </>
                        )}

                        {tipo === 'admin' && (
                            <input
                                placeholder="Rol"
                                required
                                value={form.rol ?? ''}
                                onChange={(e) => setForm({ ...form, rol: e.target.value })}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />
                        )}

                        {error && <p className="text-sm text-red-600">{error}</p>}

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setModal('')}
                                className="px-4 py-2 rounded-xl text-gray-700 bg-gray-100 hover:bg-gray-200"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-xl text-white bg-amber-500 hover:bg-amber-600"
                            >
                                {modal === 'agregar' ? 'Agregar' : 'Guardar cambios'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* MODAL ELIMINAR */}
            {modal === 'eliminar' && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setModal('')}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4"
                    >
                        <h2 className="text-lg font-bold text-gray-900">Eliminar {tipo}</h2>
                        <p className="text-gray-700">
                            ¿Seguro que quieres eliminar a {seleccionado.nombre}? Esta acción no se puede deshacer.
                        </p>

                        {error && <p className="text-sm text-red-600">{error}</p>}

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setModal('')}
                                className="px-4 py-2 rounded-xl text-gray-700 bg-gray-100 hover:bg-gray-200"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={eliminar}
                                className="px-4 py-2 rounded-xl text-white bg-red-500 hover:bg-red-600"
                            >
                                Sí, eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}