import { useOrder } from '../store/UseAuthStore';
import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/UseAuthStore';

import axios from 'axios';

function Orders (){

    const NUMEROS_OPCION = {
        opcion1: 6,
    };

    const [direccion, setDireccion] = useState("");

    const [acumulador, setAcumulador] = useState(0);

    const [modalidad, setModalidad] = useState('');

    const user = useAuthStore((state) => state.user);

    const [seleccionado, setSeleccionado] = useState(0);

    const [mostrarModal, setMostrarModal] = useState(false);

    const [deliverys, setDeliverys] = useState([]);

    const [editando, setEditando] = useState(null); // índice del pedido, o null si está cerrado
    const [nuevaCantidad, setNuevaCantidad] = useState(1);
    const [errorCantidad, setErrorCantidad] = useState("");

    const pedidos = useOrder((state) => state.pedidos);
    const actualizarCantidad = useOrder((state)=> state.actualizarCantidad)
    const eliminar = useOrder((state) => state.eliminar);
    const limpiarPedidos = useOrder((state) => state.limpiarPedidos);


    const registrarPedidos = async (idCompra) => {
        await Promise.all(
            pedidos.map((dato) =>
                axios.post("https://restaurante-nwzo.onrender.com/detalle-compras", {
                    id_compra: idCompra,
                    id_producto: dato.id,
                    cantidad: dato.cantidad
                })
            )
        );
    };

    const confirmarCompra = async () => {
        if (pedidos.length === 0) return null;

        const numeroOpcion = NUMEROS_OPCION[seleccionado] ?? null;

        function formatearFechaHora(date) {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");
        const hh = String(date.getHours()).padStart(2, "0");
        const min = String(date.getMinutes()).padStart(2, "0");
        const ss = String(date.getSeconds()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
        }


        const ahora = new Date();
        let hora = null;
        let llegada = null;
        if (seleccionado !== 0) {
            hora = formatearFechaHora(ahora);

            const minutosAleatorios = Math.floor(Math.random() * (45 - 5 + 1)) + 5;
            const fechaLlegada = new Date(ahora.getTime() + minutosAleatorios * 60 * 1000);
            llegada = formatearFechaHora(fechaLlegada);
        }


        const respuesta = await axios.post("https://restaurante-nwzo.onrender.com/compras", {
            id_usuario: user.id_usuario,
            modalidad: modalidad,
            id_empleado: seleccionado,
            direccion: direccion.trim(),
            hsalida: hora,
            hentrega: llegada
        });

        // Ajusta según lo que devuelva tu API (ej. respuesta.data.id_compra o respuesta.data.id)
        const idCompra = respuesta.data.id_compra;
        
        if(idCompra){
            setMostrarModal(true);
        }

        try {
            await registrarPedidos(idCompra);
        } catch (error) {
            console.error("error al registrar pedidos: ", error.response?.data)
        }
        

        return idCompra;
    };

    const handleChange = (e) => {
        setSeleccionado(e.target.value);
    };

    const abrirEditar = (index) => {
    setEditando(index);
    setNuevaCantidad(pedidos[index].cantidad);
    setErrorCantidad("");
    };

    const cerrarEditar = () => {
    setEditando(null);
    setErrorCantidad("");
    };

    const guardarCantidad = () => {
    const cantidad = Number(nuevaCantidad);

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        setErrorCantidad("Ingresa una cantidad entera de 1 o más");
        return;
    }

    actualizarCantidad(editando, cantidad);
    cerrarEditar();
    };


    const handleConfirmarCompra = async () => {
        try {
            await confirmarCompra();
            setAcumulador(acumulador + 1);
        } catch (error) {
            console.error("Error al confirmar la compra:", error.response?.data);
        }
    };


    const listarDeliverys = async () => {
        try {
            const resp2=await axios.get("https://restaurante-nwzo.onrender.com/empleados/deliverys");
            setDeliverys(resp2.data)
        } catch (error) {
           console.error('error en la busqueda de deliverys: ', error.response?.data) 
        }
        
    }
    useEffect(() => {
        listarDeliverys();
    }, []);


    const total = pedidos.reduce(
        (acc, item) => acc + item.precio * item.cantidad,0);
    
    return (
        <>
            <div className='w-full h-26.25 bg-white'></div>
            <h2 className='mi-letra-carta italic text-6xl font-bold text-center mt-25' >Pedidos</h2>
            <div className="flex px-[4%] gap-6 my-8 ">
                <div className="flex-1 flex flex-col shadow-xl p-3 overflow-y-auto min-h-0">
                    <p className="font-bold font-sans text-xl my-6">Orden</p>
                    <table>
                        <thead className="bg-black text-white ">
                            <tr>
                                {/* <td className="p-5 font-bold text-center">IMAGEN</td> */}
                                <td className="p-5 font-bold text-center">NOMBRE</td>
                                <td className="p-5 font-bold text-center">PRECIO</td>
                                <td className="p-5 font-bold text-center">CANTIDAD</td>
                                <td className="p-5 font-bold text-center">ACCIONES</td>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                pedidos.map((pedido, index)=>{
                                    return(
                                        <tr key={index} className='my-2'>
                                            <td className="py-3 px-4 text-center font-sans font-thin text-xl">{pedido.nombre}</td>
                                            <td className="py-3 px-4 text-center font-sans font-thin text-xl">{pedido.precio} Bs</td>
                                            <td className="py-3 px-4 text-center font-sans font-thin text-xl">{pedido.cantidad}</td>
                                            <td>
                                                <div className='flex gap-4 justify-center'>
                                                    <button
                                                        onClick={() => abrirEditar(index)}
                                                        className="bg-green-700 p-2 rounded-xl text-white"
                                                    >
                                                        editar
                                                    </button>
                                                    <button onClick={() => eliminar(index)} className='bg-red-700 p-2 rounded-xl text-white'>eliminar</button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <div className="bg-white shadow-xl p-4 rounded h-1/2">
                        <p className="font-bold font-sans text-xl my-6">Total de la orden</p>
                        <div className='grid grid-rows-3 '>
                            <div className='grid grid-cols-2'>
                                <div className='font-sans font-thin p-2 text-xl'>Subtotal de la orden</div>
                                <div className='font-sans font-thin p-2 text-center text-xl'>{pedidos.length}</div>
                            </div>
                            <div className='grid grid-cols-2'>
                                <div className='font-sans font-thin p-2 text-xl'>Tipo de Compra</div>
                                <div className='font-sans font-thin p-2 text-center text-xl'>Orden de productos</div>
                            </div>
                            <div className='grid grid-cols-2'>
                                <div className='font-sans font-thin p-2 text-xl'>Total</div>
                                <div className='font-sans font-thin p-2 text-center text-xl'>
                                    {
                                        total
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white shadow-xl p-4 rounded">
                        <p className="font-bold font-sans text-xl py-6">Metodo de pago</p>

                        <div className="flex gap-8 ml-2 my-2">
                            <label className="flex items-center gap-2 text-lg cursor-pointer">
                                <input
                                    type="radio"
                                    name="modalidad"
                                    value="delivery"
                                    checked={modalidad === 'delivery'}
                                    onChange={(e) => setModalidad(e.target.value)}
                                />
                                Delivery
                            </label>
                            <label className="flex items-center gap-2 text-lg cursor-pointer">
                                <input
                                    type="radio"
                                    name="modalidad"
                                    value="presencial"
                                    checked={modalidad === 'presencial'}
                                    onChange={(e) => setModalidad(e.target.value)}
                                />
                                Pago físico
                            </label>
                        </div>

                        {modalidad === 'delivery' && (
                            <>
                                <select name="disponibles"
                                        id="disponibles"
                                        value={seleccionado}
                                        onChange={handleChange} 
                                        className='w-[95%] h-12 border border-gray-400 rounded-lg text-lg my-2 ml-2'>
                                    <option value="">-- disponibles --</option>
                                    {
                                        deliverys.map((item)=>(
                                            <option key={item.id_empleado}  value={item.id_empleado} className='flex justify-between'>{item.nombre} {item.telefono}</option>
                                        ))
                                    }
                                </select>
                                <input  type="text"
                                        name="direccion"
                                        id="direccion"
                                        value={direccion}
                                        onChange={(e) => setDireccion(e.target.value)}
                                        placeholder="direccion"
                                        className='w-[95%] h-12 border border-gray-400 rounded-lg text-lg p-4 my-2 ml-2'/>
                                <p className="ml-2 text-sm text-gray-600">Seleccionado: {seleccionado || "Ninguno"}      </p>
                            </>
                        )}

                        <div className='w-full flex justify-center gap-10'>
                            <button
                            type='button'
                                onClick={handleConfirmarCompra}
                                className='px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors shadow-sm'>
                                Terminar Orden
                            </button>
                            <button onClick={limpiarPedidos} className='px-6 py-3 rounded-lg bg-black hover:bg-black/80 text-white font-medium text-sm transition-colors shadow-sm'>
                                Vaciar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {mostrarModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-center shadow-xl">
                    <p className="text-base font-medium text-zinc-900">compra terminada</p>

                    <button
                        type="button"
                        onClick={() => setMostrarModal(false)}
                        className="mt-4 rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
                    >
                        Aceptar
                    </button>
                    </div>
                </div>
            )}
            {editando !== null && pedidos[editando] && (
  <div
    className="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
    onClick={cerrarEditar}
  >
    <div
      className="bg-white rounded-3xl shadow shadow-black w-11/12 max-w-sm p-6 flex flex-col items-center space-y-4"
      onClick={(e) => e.stopPropagation()}
    >
      <h3 className="text-2xl font-sans">Editar cantidad</h3>
      <p className="text-lg font-thin">{pedidos[editando].nombre}</p>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setNuevaCantidad((c) => Math.max(1, Number(c) - 1))}
          className="bg-black text-white w-10 h-10 rounded-full text-2xl"
          aria-label="Disminuir cantidad"
        >
          -
        </button>

        <input
          type="number"
          min="1"
          value={nuevaCantidad}
          onChange={(e) => {
            setNuevaCantidad(e.target.value);
            setErrorCantidad("");
          }}
          className="border-b border-black/60 focus:outline-none w-20 text-center text-xl"
        />

        <button
          type="button"
          onClick={() => setNuevaCantidad((c) => Number(c) + 1)}
          className="bg-black text-white w-10 h-10 rounded-full text-2xl"
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>

      {errorCantidad && (
        <p className="text-red-600 text-sm text-center">{errorCantidad}</p>
      )}

      <div className="flex gap-4">
        <button
          type="button"
          onClick={guardarCantidad}
          className="bg-green-700 text-white px-4 py-2 rounded-xl"
        >
          guardar
        </button>
        <button
          type="button"
          onClick={cerrarEditar}
          className="bg-amber-500 text-white px-4 py-2 rounded-xl"
        >
          cancelar
        </button>
      </div>
    </div>
  </div>
)}
        </>
    )
}

export default Orders;