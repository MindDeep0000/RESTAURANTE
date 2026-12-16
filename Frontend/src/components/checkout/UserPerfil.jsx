import { useOrder } from '../../store/UseAuthStore'

const UserPerfil = () => {

    const compras = useOrder((state) => state.compras);

    return (
        <>

        <div className="w-full h-26.25 bg-white"></div>
    

        <div className="min-h-screen bg-gray-50 flex flex-col justify-between font-sans px-7">

            {/* CONTENIDO PRINCIPAL */}
            <div className="max-w-7xl mx-auto w-full px-4 py-8">
                {/* Búsqueda Principal */}
                <div className="flex justify-center mb-10">
                    <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm w-full max-w-2xl p-1.5 focus-within:border-amber-500">
                        <input
                            type="text"
                            defaultValue="----"
                            className="grow px-4 py-2 text-gray-700 outline-none text-sm bg-transparent"
                        />
                        <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-md font-medium text-sm transition-colors shadow-sm flex items-center gap-2">
                            Buscar
                        </button>
                    </div>
                </div>

            {/* Sección Principal */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar (Filtros) */}
                <div className="space-y-6">
                    <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-3 text-sm">
                        Busquedas Actuales
                        </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded border border-gray-200">
                                    Burger
                                </span>
                                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded border border-gray-200">
                                    Restaurant
                                </span>
                                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded border border-gray-200">
                                    Pizza
                                </span>
                            </div>
                    </div>

                    {/* SECCION DE CATEGORIAS */}
                    <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-3 text-sm">Clasificacion por Categorias</h3>

                        <div className="space-y-2.5 text-sm text-gray-600">
                        {["Comidas", "Sopas", "Bebidas",].map((cat, idx) => (
                            <label
                                key={idx}
                                className="flex items-center gap-2.5 cursor-pointer hover:text-amber-600"
                            >
                                <input
                                    type="checkbox"
                                    className="rounded border-gray-300 text-amber-500 focus:ring-amber-500 w-4 h-4"
                                />
                                <span>{cat}</span>
                            </label>
                        ))}
                        </div>
                    </div>

                    {/* Precios por Rangos */}
                    <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-3 text-sm">Precios por rangos</h3>
                        <div className="flex justify-between text-xs text-gray-500 font-bold mb-2">
                            <span className="bg-amber-500 text-white px-2 py-0.5 rounded">10.0</span>
                            <span className="bg-amber-500 text-white px-2 py-0.5 rounded">70.0</span>
                        </div>
                        <input
                            type="range"
                            min="10"
                            max="70"
                            defaultValue="25"
                            className="w-full accent-amber-500 cursor-pointer"
                        />
                    </div>
        </div>

            {/* Listado de Resultados */}
            <div className="lg:col-span-3 space-y-4">
                
{/* <h2 className="text-lg font-bold text-gray-800 mb-2">Resultados de Busqueda</h2> */}
                {compras.length == 0 ? (
                    <div className="flex">
                        <h2 className=" text-center w-full font-medium">Todavia no se han registrado compras.</h2>
                    </div>
                ) : (
                    
                    compras.map((item) => {
                        return (
                            <div
                                key={item.id}
                                className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 hover:border-amber-500 transition-all"
                            >
                                {/* sobre el producto */}
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block"></span>
                                            <h4 className="font-bold text-gray-800 text-base">{item.nombre}</h4>
                                        </div>

                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            <span>{item.descripcion}</span>
                                            <span className="flex items-center gap-1">{item.fecha}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Detalles requeridos (Fecha, Pago, Cantidad) */}
                                <div className="flex flex-wrap items-center gap-6 text-xs text-gray-600 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
                                    <div className="flex flex-col gap-1">
                                        <span className="flex items-center gap-1 text-gray-500">
                                            <strong className="text-gray-700">Fecha de compra:</strong>{" "}{item.date}
                                        </span>
                                        <span className="flex items-center gap-1 text-gray-500">
                                            <strong className="text-gray-700">Tipo de pago:</strong>{" "}{item.paymentType}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <span className="flex items-center gap-1 text-gray-500">
                                            <strong className="text-gray-700">Cantidad del pedido:</strong>{" "}{item.quantity}
                                        </span>
                                        <button className="text-amber-600 hover:text-amber-700 font-medium underline text-left">Ocultar detalles</button>
                                    </div>
                                </div>

                                {/* Estrellas y Precio */}
                                <div className="flex items-center justify-between md:flex-col md:items-end w-full md:w-auto gap-2">
                                    <div className="flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">{item.stars}</div>
                                    <div className="text-right">
                                        <span className="font-bold text-gray-900 text-base">${item.price.toFixed(2)}</span>
                                        <span className="text-xs text-gray-400 block">Por ejemplo</span>
                                    </div>
                                </div>                    
                            </div>
                        )
                    })
                )}
                </div>
            </div>
            </div>
        </div>
        </>
    )
}

export default UserPerfil;