import { NavLink } from "react-router";
import { useOrder } from "../store/UseAuthStore";
import { useAuthStore } from "../store/UseAuthStore";
import axios from "axios";
import { useEffect } from "react";
export default function Shopping() {

    const compras = useOrder((state) => state.compras);
    const setCompras = useOrder((state) => state.setCompras); // ajusta al nombre real en tu store
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (!user?.id_usuario) return;

        const listarComprasDeCliente = async (id_usuario) => {
            try {
                const { data } = await axios.get(
                    `https://restaurante-nwzo.onrender.com/compras/cliente/${id_usuario}`
                );
                setCompras(data);
            } catch (error) {
                console.error("Error al listar las compras:", error.response?.data);
            }
        };

        listarComprasDeCliente(user.id_usuario);
    }, [user?.id_usuario, setCompras]);

    
    return (
        
        <section className="w-full max-w-7xl mx-auto px-4 mb-26.25">
            <div className='w-full h-26.25 bg-white'></div>
            
            {/* Encabezado opcional de sección */}
            <div className="flex justify-center gap-2 mb-6">
                <h2 className='mi-letra-carta italic text-6xl font-bold text-center mt-25' >Compras Realizadas</h2>
            </div>

            {/* Contenedor de la tabla */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm overflow-hidden h-screen flex flex-col">
            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse min-w-180">
                    <thead className="sticky top-0 bg-white z-10">
                    <tr className="bg-zinc-900 text-white text-xs uppercase tracking-wider border-b-2 border-amber-500">
                        <th className="py-4 px-6 font-semibold">Nro. Pedido</th>
                        <th className="py-4 px-6 font-semibold">Nombre</th>
                        <th className="py-4 px-6 font-semibold">Precio Total</th>
                        <th className="py-4 px-6 font-semibold text-center">Cantidad de Pedidos</th>
                        <th className="py-4 px-6 font-semibold text-center">Fecha y Hora</th>
                    </tr>
                    </thead>

                    <tbody className="divide-y divide-zinc-100 text-sm">
                    {compras.length === 0 ? (
                        <tr>
                        <td colSpan={6} className="py-12 text-center text-zinc-500">
                            No hay productos en la lista.
                        </td>
                        </tr>
                    ) : (
                        compras.map((item, index) => {
                        // const estaAgregado = agregadoId === item.id;

                        return (
                            <tr
                            key={item.index}
                            className="group hover:bg-amber-500/3 transition-colors duration-150"
                            >
                            {/* Imagen */}
                            <td className="py-4 px-6">
                                <div className="w-16 h-16 rounded-full overflow-hidden bg-zinc-50 flex justify-center items-center">
                                    
                                    <p className="text-black text-3xl">
                                        {index+1}    
                                    </p>
                                </div>
                            </td>

                            {/* Nombre y categoría */}
                            <td className="py-4 px-6">
                                <p className="font-semibold text-zinc-800 text-base">
                                {item.producto}
                                </p>
                            </td>

                            {/* Precio unitario */}
                            <td className="py-4 px-6 font-semibold text-zinc-700 tabular-nums">
                                ${item.precioTotal}
                            </td>

                            {/* Selector de cantidad */}
                            <td className="py-4 px-6">
                                <div className="inline-flex items-center justify-center w-full">
                                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50/70 p-0.5">
                                    <span className="w-10 text-center font-semibold text-zinc-800 tabular-nums select-none">
                                        {item.cantidad}
                                    </span>
                                </div>
                                </div>
                            </td>

                            <td className="py-4 px-6">
                                <div className="inline-flex items-center justify-center w-full">
                                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50/70 p-0.5">
                                    {item.fecha_hora
                                                ? new Date(item.fecha_hora).toLocaleString("es-BO", {
                                                    day: "2-digit",
                                                    month: "2-digit",
                                                    year: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })
                                                : "—"}
                                </div>
                                </div>
                            </td>

                            </tr>
                        );
                        })
                    )}
                    </tbody>
                </table>
                </div>
            </div>
        </section>
    );
}