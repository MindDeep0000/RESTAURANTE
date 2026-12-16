import { useState, useEffect } from "react";
import axios from 'axios';
const Services = () => {

    const [datosServicios, setDatosServicios] = useState([]);
    const obtenerServicios = async () => {
        const resp=await axios.get("https://restaurante-nwzo.onrender.com/servicios");
        setDatosServicios(resp.data)
    }
    useEffect(() => {
        obtenerServicios();
    }, []); 


    return (
        <div>
            <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <h2 className='mi-letra-carta italic text-6xl font-bold text-center my-25' >Servicios</h2>
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                
                {datosServicios.map((item, index) => (
                <div 
                    key={index}
                    className="bg-gray-100 p-6 rounded-xl flex flex-col items-center text-center shadow-sm border hover:border-amber-500 hover:shadow-md hover:ring-1 hover:ring-amber-500 hover:bg-white hover:-translate-y-3 ease-out transition-all duration-300"
                >
                    <div className="w-28 h-28 rounded-full overflow-hidden flex items-center justify-center mb-6 shadow-sm bg-amber-500">
                    <img
                        src={item.url_imagen}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    </div>

                    {/* Título */}
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {item.nombre}
                    </h3>

                    {/* Costo */}
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {item.costo} Bs
                    </h3>

                    {/* Descripción */}
                    <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
                    {item.descripcion}
                    </p>
                </div>
                ))}

            </div>
        </div>
        </div>
    )
}

export default Services
