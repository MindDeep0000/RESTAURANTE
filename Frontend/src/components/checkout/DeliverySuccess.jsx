import chica_scooter from '../../../public/chica_scooter.png';
export default function Delivery() {
    return (
        
        <div className="min-h-screen bg-white flex flex-col items-center justify-between py-10 px-4 relative overflow-hidden font-sans translate-y-26.25">
            
            {/* Elementos decorativos flotantes de fondo */}
            <div className="absolute top-12 left-8 w-6 h-6 bg-purple-300 rounded-full opacity-70"></div>
                <div className="absolute top-20 left-24 w-8 h-8 bg-purple-400 rounded-md rotate-12 opacity-50"></div>
                <div className="absolute top-6 right-24 w-12 h-6 border-t-4 border-amber-500 rounded-full"></div>
                <div className="absolute top-28 right-16 w-6 h-8 text-sky-400 font-bold flex flex-col justify-between">
                    <div className="w-6 h-1 bg-sky-400 rotate-12"></div>
                    <div className="w-6 h-1 bg-sky-400 -rotate-12"></div>
                    <div className="w-6 h-1 bg-sky-400 rotate-12"></div>
                </div>
            <div className="absolute bottom-32 right-20 w-5 h-5 bg-purple-400 rounded-full opacity-60"></div>

            {/* Contenido Principal */}
            <div className="flex flex-col items-center text-center max-w-2xl w-full z-10 my-auto">
                
                {/* Títulos */}
                <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-wider mb-2">
                    Llegaremos en Seguida!
                </h1>
                <p className="text-gray-500 text-sm md:text-base">
                    No nos tardamos
                </p>
                </div>

                {/* Ilustración (Usando la imagen generada con amber-500) */}
                <div className="mb-10 w-full max-w-md flex justify-center">
                <img 
                    src={chica_scooter} 
                    alt="Ilustración de chica en scooter con detalles en amber-500" 
                    className="w-full h-auto object-contain"
                />
                </div> 

                {/* Formulario de Suscripción */}
                <div className="w-full max-w-lg px-4">
                    <p className="text-gray-700 text-sm md:text-base mb-4 font-medium">
                        Suscribete a Nuestro Canal para conocer las Últimas Actualizaciones
                    </p>
                    
                    <form  className="flex flex-col sm:flex-row items-center bg-white border border-gray-300 rounded-lg overflow-hidden p-1.5 shadow-sm focus-within:border-amber-500 transition-colors">
                        <input
                        type="email"
                        placeholder="Enter Your Email"
                        required
                        className="grow px-4 py-3 text-gray-700 focus:outline-none text-sm w-full bg-transparent"
                        />
                        <button
                        type="submit"
                        className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-medium px-6 py-3 rounded-md transition-colors text-sm shadow-sm whitespace-nowrap"
                        >
                        Send Request
                        </button>
                    </form>
                </div>
                
            </div>
        </div>
    );
}