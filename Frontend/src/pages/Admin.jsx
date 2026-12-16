import { FaShareAlt, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

    const chefs = [
    { id: 1, name: 'Sarah Albert', role: 'Senior Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'Raiyan Kovin', role: 'Senior Chef', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400' },
    ];

function Admin() {
    return (
        <>
        
        <div className="w-full h-26.25 bg-white"></div>
        {/* Cabecera y Botón visual de Agregar */}
        <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
            <div>
            <h1 className="text-2xl font-bold text-gray-900">Directorio de Chefs</h1>
            <p className="text-gray-600 text-sm">Diseño visual con opciones CRUD</p>
            </div>
            <div className="bg-amber-500 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-md cursor-default">
            <FaPlus className="w-4 h-4" /> Agregar Chef
            </div>
        </div>

        {/* Grid de Tarjetas */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-16">
            {chefs.map((chef) => (
            <div 
                key={chef.id} 
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:shadow-lg relative group"
            >
                {/* Botones visuales de Editar y Eliminar flotantes en la imagen */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                <div 
                    className="bg-white/90 text-gray-800 p-2.5 rounded-lg shadow-md cursor-default"
                    title="Editar (Visual)"
                >
                    <FaEdit className="w-4 h-4" />
                </div>
                <div 
                    className="bg-red-500/90 text-white p-2.5 rounded-lg shadow-md cursor-default"
                    title="Eliminar (Visual)"
                >
                    <FaTrash className="w-4 h-4" />
                </div>
                </div>

                {/* Imagen del Chef */}
                <div className="w-full h-72 overflow-hidden bg-gray-200">
                <img 
                    src={chef.image} 
                    alt={chef.name} 
                    className="w-full h-full object-cover object-center"
                />
                </div>

                {/* Información y Botón visual de Compartir */}
                <div className="p-4 flex items-center justify-between">
                <div>
                    <h3 className="text-gray-900 font-bold text-lg">{chef.name}</h3>
                    <p className="text-amber-600 text-sm font-medium">{chef.role}</p>
                </div>

                <div 
                    className="bg-amber-500 text-white p-3 rounded-lg shadow-sm cursor-default"
                    title="Compartir (Visual)"
                >
                    <FaShareAlt className="w-4 h-4" />
                </div>
                </div>
            </div>
            ))}
        </div>
        
        </>
    );
}

export default Admin;