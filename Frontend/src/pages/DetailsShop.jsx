import { useState } from 'react';

const PRODUCTOS = [
    {
        id: 1,
        nombre: 'Double Patty Veg Burger',
        etiqueta: 'Pure veg',
        rating: '4.5',
        reviews: 20,
        descripcion:
        'Hamburguesa artesanal con doble medallón vegetal, vegetales frescos, queso y salsa especial en pan tostado.',
        precio: 20.0,
        imagen:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
        addons: [
        {
            id: 'addon-1',
            nombre: 'French Fries',
            precio: 4.5,
            imagen:
            'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-2',
            nombre: 'Cheese Fries',
            precio: 5.5,
            imagen:
            'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-3',
            nombre: 'Crispy Onion',
            precio: 3.5,
            imagen:
            'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-4',
            nombre: 'Garlic Dip',
            precio: 2.0,
            imagen:
            'https://images.unsplash.com/photo-1472476474098-bd45de34ea99?auto=format&fit=crop&w=120&q=80',
        },
        ],
    },
    {
        id: 2,
        nombre: 'Fried Rice',
        etiqueta: 'Chef special',
        rating: '4.7',
        reviews: 34,
        descripcion:
        'Arroz salteado al wok con verduras crocantes, especias suaves y toque aromático de la casa.',
        precio: 50.0,
        imagen:
        'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80',
        addons: [
        {
            id: 'addon-1',
            nombre: 'French Fries',
            precio: 4.5,
            imagen:
            'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-4',
            nombre: 'Garlic Dip',
            precio: 2.0,
            imagen:
            'https://images.unsplash.com/photo-1472476474098-bd45de34ea99?auto=format&fit=crop&w=120&q=80',
        },
        ],
    },
    {
        id: 3,
        nombre: 'Green Salad',
        etiqueta: 'Fresh',
        rating: '4.6',
        reviews: 18,
        descripcion:
        'Mix de hojas verdes, tomate cherry, pepino, semillas y aderezo ligero preparado al momento.',
        precio: 45.0,
        imagen:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80',
        addons: [
        {
            id: 'addon-3',
            nombre: 'Crispy Onion',
            precio: 3.5,
            imagen:
            'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-4',
            nombre: 'Garlic Dip',
            precio: 2.0,
            imagen:
            'https://images.unsplash.com/photo-1472476474098-bd45de34ea99?auto=format&fit=crop&w=120&q=80',
        },
        ],
    },
    {
        id: 4,
        nombre: 'Pasta',
        etiqueta: 'Popular',
        rating: '4.8',
        reviews: 42,
        descripcion:
        'Pasta al dente bañada en salsa cremosa con hierbas mediterráneas y queso rallado.',
        precio: 35.0,
        imagen:
        'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80',
        addons: [
        {
            id: 'addon-1',
            nombre: 'French Fries',
            precio: 4.5,
            imagen:
            'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-2',
            nombre: 'Cheese Fries',
            precio: 5.5,
            imagen:
            'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=120&q=80',
        },
        ],
    },
    {
        id: 5,
        nombre: 'Pizza',
        etiqueta: 'Wood fired',
        rating: '4.9',
        reviews: 56,
        descripcion:
        'Masa crujiente con salsa de tomate natural, mozzarella fundida y selección de ingredientes frescos.',
        precio: 55.0,
        imagen:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
        addons: [
        {
            id: 'addon-2',
            nombre: 'Cheese Fries',
            precio: 5.5,
            imagen:
            'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=120&q=80',
        },
        {
            id: 'addon-4',
            nombre: 'Garlic Dip',
            precio: 2.0,
            imagen:
            'https://images.unsplash.com/photo-1472476474098-bd45de34ea99?auto=format&fit=crop&w=120&q=80',
        },
        ],
    },
];

const RELACIONADOS = [
    { id: 2, nombre: 'Fried Rice', descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing.', precio: 50.0 },
    { id: 3, nombre: 'Green Salad', descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing.', precio: 45.0 },
    { id: 4, nombre: 'Pasta', descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing.', precio: 35.0 },
    { id: 5, nombre: 'Pizza', descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing.', precio: 55.0 },
];

export default function DetailsShop() {
    //{ onAgregarCarrito, onComprarAhora }
    const [productoActivoId, setProductoActivoId] = useState(1);
    const [cantidad, setCantidad] = useState(1);
    const [addonsSeleccionados, setAddonsSeleccionados] = useState([]);
    const [inicioCarrusel, setInicioCarrusel] = useState(0);
    // const [agregadoFeedback, setAgregadoFeedback] = useState(false);

    const productoActivo = PRODUCTOS.find((p) => p.id === productoActivoId) || PRODUCTOS[0];

    const toggleAddon = (addonId) => {
        setAddonsSeleccionados((prev) =>
        prev.includes(addonId)
            ? prev.filter((id) => id !== addonId)
            : [...prev, addonId]
        );
    };

        const seleccionarProducto = (id) => {
            setProductoActivoId(id);
            setCantidad(1);
            setAddonsSeleccionados([]);
        };

        const totalAddons = (productoActivo.addons || [])
            .filter((a) => addonsSeleccionados.includes(a.id))
            .reduce((acc, a) => acc + a.precio, 0);

        const precioTotalUnitario = productoActivo.precio + totalAddons;

        // const handleAddToCart = (item = productoActivo, qty = cantidad) => {
        //     // const payload = {
        //     // ...item,
        //     // cantidad: qty,
        //     // addons: (productoActivo.addons || []).filter((a) =>
        //     //     addonsSeleccionados.includes(a.id)
        //     // ),
        //     // precioUnitarioFinal: precioTotalUnitario,
        //     // };

        //     // if (onAgregarCarrito) {
        //     // onAgregarCarrito(payload);
        //     // }


        //     setAgregadoFeedback(true);
        //     setTimeout(() => setAgregadoFeedback(false), 1400);
        // };

    const handleMoverCarrusel = (dir) => {
        setInicioCarrusel((prev) => {
        const next = prev + dir;
        if (next < 0) return Math.max(0, RELACIONADOS.length - 4);
        if (next > Math.max(0, RELACIONADOS.length - 4)) return 0;
        return next;
        });
    };

    const visibles = RELACIONADOS.slice(inicioCarrusel, inicioCarrusel + 4);

    return (
        <section className="w-full max-w-6xl mx-auto px-4 py-10 space-y-12">
        {/* Tarjeta principal de detalle */}
        <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Imagen izquierda */}
            <div className="lg:col-span-5 bg-zinc-950 flex items-center justify-center p-6 lg:p-8 min-h-70">
            <img
                src={productoActivo.imagen}
                alt={productoActivo.nombre}
                className="w-full h-64 lg:h-72 object-cover rounded-xl shadow-lg"
            />
            </div>

            {/* Contenido derecho */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
                    {productoActivo.nombre}
                    </h2>
                    <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
                    <span className="text-amber-500 font-semibold">★ {productoActivo.rating}</span>
                    <span>•</span>
                    <span>{productoActivo.reviews} Reviews</span>
                    </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-700 border border-amber-500/30 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    {productoActivo.etiqueta}
                </span>
                </div>

                <p className="text-sm text-zinc-500 leading-relaxed">
                {productoActivo.descripcion}
                </p>

                {/* Precio y Cantidad */}
                <div className="flex flex-wrap items-center gap-8 pt-2">
                <div>
                    <span className="block text-xs font-medium text-zinc-400">
                    Price
                    </span>
                    <span className="text-xl font-bold text-amber-500 tabular-nums">
                    ${precioTotalUnitario.toFixed(2)}
                    </span>
                </div>

                <div>
                    <span className="block text-xs font-medium text-zinc-400 mb-1">
                    Quantity
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
                    <button
                        type="button"
                        onClick={() => setCantidad((c) => Math.max(1, c - 1))}
                        disabled={cantidad <= 1}
                        aria-label="Disminuir cantidad"
                        className="w-7 h-7 flex items-center justify-center rounded-md text-zinc-600 hover:bg-white hover:text-amber-600 disabled:opacity-40 transition cursor-pointer"
                    >
                        −
                    </button>
                    <span className="w-9 text-center text-sm font-semibold text-zinc-800 tabular-nums">
                        {cantidad}
                    </span>
                    <button
                        type="button"
                        onClick={() => setCantidad((c) => c + 1)}
                        aria-label="Aumentar cantidad"
                        className="w-7 h-7 flex items-center justify-center rounded-md text-zinc-600 hover:bg-white hover:text-amber-600 transition cursor-pointer"
                    >
                        +
                    </button>
                    </div>
                </div>
                </div>

                {/* Add Ons */}
                {productoActivo.addons?.length > 0 && (
                <div className="pt-2">
                    <span className="block text-xs font-semibold text-zinc-700 mb-2.5">
                    Add On
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {productoActivo.addons.map((addon) => {
                        const checked = addonsSeleccionados.includes(addon.id);
                        return (
                        <label
                            key={addon.id}
                            className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-xs cursor-pointer transition ${
                            checked
                                ? 'border-amber-500 bg-amber-500/5 text-zinc-900'
                                : 'border-zinc-200 hover:border-amber-500/40 text-zinc-700'
                            }`}
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                            <img
                                src={addon.imagen}
                                alt={addon.nombre}
                                className="w-7 h-7 rounded-md object-cover shrink-0"
                            />
                            <span className="font-medium truncate">
                                {addon.nombre}
                            </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] font-semibold text-amber-600">
                                +${addon.precio.toFixed(2)}
                            </span>
                            <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddon(addon.id)}
                                className="w-4 h-4 rounded accent-amber-500 cursor-pointer"
                            />
                            </div>
                        </label>
                        );
                    })}
                    </div>
                </div>
                )}
            </div>

            {/* Botones de acción */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                type="button"
                // onClick={() => handleAddToCart()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 active:scale-[0.99] shadow-sm shadow-amber-500/25 transition cursor-pointer"
                >
                {/* <span>{agregadoFeedback ? '✓ Added to Cart' : 'Add To Cart'}</span> */}
                </button>

                <button
                type="button"
                // onClick={() =>
                //     onComprarAhora
                //     ? onComprarAhora({ ...productoActivo, cantidad, addonsSeleccionados })
                //     : handleAddToCart()
                // }
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-amber-600 bg-white border border-amber-500/50 hover:bg-amber-500/10 transition cursor-pointer"
                >
                <span>Buy Now</span>
                </button>
            </div>
            </div>
        </div>

        {/* Carrusel / grid de productos relacionados */}
        <div className="relative">
            {/* Flecha izquierda */}
            <button
            type="button"
            onClick={() => handleMoverCarrusel(-1)}
            aria-label="Anterior"
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white shadow-sm hover:bg-amber-600 transition cursor-pointer absolute -left-4 top-1/2 -translate-y-1/2 z-10"
            >
            ←
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibles.map((item) => {
                const datosCompletos = PRODUCTOS.find((p) => p.id === item.id);
                const esActivo = productoActivoId === item.id;

                return (
                <div
                    key={item.id}
                    onClick={() => seleccionarProducto(item.id)}
                    className={`relative bg-white rounded-xl overflow-hidden text-center flex flex-col justify-between transition cursor-pointer ${
                    esActivo
                        ? 'border-2 border-amber-500 shadow-md'
                        : 'border border-zinc-200/80 shadow-xs hover:border-amber-500/40'
                    }`}
                >
                    {/* Franja superior decorativa */}
                    <div
                    className={`h-16 w-full ${
                        esActivo ? 'bg-amber-500' : 'bg-zinc-100'
                    }`}
                    />

                    {/* Imagen circular superpuesta */}
                    <div className="-mt-10 mx-auto w-20 h-20 rounded-full p-1 bg-white shadow-sm">
                    <img
                        src={datosCompletos?.imagen}
                        alt={item.nombre}
                        className="w-full h-full rounded-full object-cover"
                    />
                    </div>

                    {/* Cuerpo de tarjeta */}
                    <div className="px-4 pt-3 pb-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                        <h3 className="font-bold text-zinc-900 text-base">
                        {item.nombre}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {item.descripcion}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <p className="text-sm font-bold text-amber-500 tabular-nums">
                        ${item.precio.toFixed(1)}
                        </p>
                        <button
                        type="button"
                        // onClick={(e) => {
                        //     e.stopPropagation();
                        //     handleAddToCart(datosCompletos || item, 1);
                        // }}
                        className="w-full py-2 px-4 rounded-md text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 transition cursor-pointer"
                        >
                        Add To Cart
                        </button>
                    </div>
                    </div>
                </div>
                );
            })}
            </div>

            {/* Flecha derecha */}
            <button
            type="button"
            onClick={() => handleMoverCarrusel(1)}
            aria-label="Siguiente"
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white shadow-sm hover:bg-amber-600 transition cursor-pointer absolute -right-4 top-1/2 -translate-y-1/2 z-10"
            >
            →
            </button>
        </div>
        </section>
    );
}