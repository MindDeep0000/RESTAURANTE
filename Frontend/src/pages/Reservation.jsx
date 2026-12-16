import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUserFriends, FaRegCalendarAlt } from "react-icons/fa";
export default function Reservation() {
    

    const formatearFechaHora = (valor) => {
    const fecha = new Date(valor);
        if (Number.isNaN(fecha.getTime())) return valor ?? "Sin fecha";

        return fecha.toLocaleString("es-BO", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const [reservas, setReservas] = useState([]);

    const mostrarReservas=async()=>{
        await axios.get('https://restaurante-nwzo.onrender.com/reservas').then((res) => setReservas(res.data));
    }

    useEffect(() => {
        mostrarReservas();
    }, []);

    return (
        
        <>
            <div className="w-full h-26.25 bg-white"></div>

            {/* RESERVAS */}

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-16">
                {reservas.map((reserva) => {
                    return (
                        <div
                        key={reserva.id_reserva}
                        className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-md transition-shadow duration-300 hover:shadow-xl"
                        >
                        {/* Encabezado: avatar, usuario y tipo */}
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber-500 font-sans text-xl font-bold uppercase text-white shadow-sm">
                            {reserva.nickname?.charAt(0) ?? "?"}
                            </div>

                            <div className="min-w-0 flex-1">
                            <h3 className="truncate font-sans text-lg font-bold leading-tight text-gray-900">
                                {reserva.nickname}
                            </h3>
                            {reserva.tipo && (
                                <span className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-0.5 font-sans text-xs font-medium capitalize text-amber-700">
                                {reserva.tipo}
                                </span>
                            )}
                            </div>
                        </div>

                        {/* Detalles */}
                        <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                            <p className="flex items-center gap-2 font-sans text-sm text-gray-700">
                            <FaUserFriends className="text-amber-500" />
                            {reserva.cant_personas} {Number(reserva.cant_personas) === 1 ? "persona" : "personas"}
                            </p>
                            <p className="flex items-center gap-2 font-sans text-sm text-gray-700">
                            <FaRegCalendarAlt className="text-amber-500" />
                            {formatearFechaHora(reserva.fecha_hora)}
                            </p>
                        </div>
                        </div>
                    )
                } )}
            </div>

        </>
    );
}