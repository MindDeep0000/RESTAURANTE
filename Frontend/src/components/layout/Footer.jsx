import { FaLocationDot } from "react-icons/fa6";
import { BsEnvelopePaperFill } from "react-icons/bs";
import { FaPhone } from "react-icons/fa";
import { FaClock } from "react-icons/fa";

import logo from '../../assets/../../public/images/logo.png';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <>
            <footer className="bg-zinc-950 text-zinc-200 border-t border-zinc-800">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    {/* Contenedor principal: 1 columna en móvil, 3 columnas en escritorio */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                    
                    {/* Columna 1: Logo y breve identidad */}
                    <div className="md:col-span-5 flex flex-col items-start gap-4">
                        <img
                        src={logo}
                        alt="Logo del restaurante"
                        className="h-14 w-auto object-contain"
                        />
                        <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                        Sabores tradicionales de Bolivia preparados al momento, pensados para
                        compartir en familia o con amigos.
                        </p>
                    </div>

                    {/* Columna 2: Contacto */}
                    <div className="md:col-span-4 flex flex-col gap-4">
                        <h2 className="font-serif text-xl font-medium text-white tracking-wide">
                        Contacto
                        </h2>
                        <ul className="flex flex-col gap-3 text-sm text-zinc-300">
                        <li className="flex items-center gap-3">
                            <FaLocationDot className="text-red-500 shrink-0 text-base" />
                            <span>918 Avenida Las Palmas</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <BsEnvelopePaperFill className="text-red-500 shrink-0 text-base" />
                            <a
                            href="mailto:boyaca@hotmail.com"
                            className="hover:text-white transition-colors"
                            >
                            boyaca@hotmail.com
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <FaPhone className="text-red-500 shrink-0 text-base" />
                            <a
                            href="tel:+1234567890"
                            className="hover:text-white transition-colors"
                            >
                            +1 234 567 890
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <FaClock className="text-red-500 shrink-0 text-base" />
                            <span>10:00 - 18:00</span>
                        </li>
                        </ul>
                    </div>

                    {/* Columna 3: Acerca de */}
                    <div className="md:col-span-3 flex flex-col gap-4">
                        <h2 className="font-serif text-xl font-medium text-white tracking-wide">
                        Acerca de
                        </h2>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                        Restaurante que ofrece todo tipo de platillos bolivianos. ¡Tenemos
                        opciones para todos los presupuestos! Ven y visítanos en nuestras
                        sucursales.
                        </p>
                    </div>

                    </div>

                    {/* Barra inferior */}
                    <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-500">
                    <p>© {year} Todos los derechos reservados.</p>
                    <p>Gastronomía Boliviana</p>
                    </div>
                </div>
                </footer>
        </>
    )
}

export default Footer
