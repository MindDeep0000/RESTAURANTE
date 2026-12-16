import logo2 from "../assets/../../public/images/logo2.png";
import fondo from "../assets/../../public/images/fondo.png";

// imagenes de productos
import chicharron from "../assets/products/chicharron.jpg";
import fricase from "../assets/products/fricase.png";
import salchipollo from "../assets/products/salchipollo.png";

import { TbShoppingCartDiscount } from "react-icons/tb";
import { LuSalad } from "react-icons/lu";
import { BiDish } from "react-icons/bi";

import { LiaGlassMartiniAltSolid } from "react-icons/lia";
import { IoFastFoodOutline } from "react-icons/io5";
import { RiServiceBellLine } from "react-icons/ri";
import { FaPlus } from "react-icons/fa6";

import { NavLink } from "react-router";

import { useOrders } from "../store/UseAuthStore";
import { useOrder } from "../store/UseAuthStore";
import { useUIStore } from "../store/UseAuthStore";
import { useAuthStore } from "../store/UseAuthStore";

import axios from 'axios';
import { useState, useEffect } from "react";

import { useLocation } from "react-router";


const BENEFICIOS = [
    {
        id: 1,
        titulo: "Descuentos Especiales",
        descripcion:
        "Promociones exclusivas y combos pensados para que disfrutes tus platos favoritos al mejor precio.",
        Icono: TbShoppingCartDiscount,
    },
    {
        id: 2,
        titulo: "Comida Fresca y Saludable",
        descripcion:
        "Ingredientes seleccionados diariamente y preparados al momento para garantizar sabor y calidad.",
        Icono: LuSalad,
    },
    {
        id: 3,
        titulo: "Servicio Rápido a la Mesa",
        descripcion:
        "Atención ágil y coordinada desde la cocina hasta tu mesa o pedido para llevar.",
        Icono: BiDish,
    },
];

const imagenes = [ chicharron,fricase,salchipollo];


const Home = () => {
    const agregar = useOrder((state) => state.agregar);
    const categoryFood = useUIStore((state) => state.categoryFood);
    const setCategoryFood = useUIStore((state) => state.setCategoryFood);
    const comidaSeleccionada = useOrder((state) => state.comidaSeleccionada);
    const seleccionarComida = useOrder((state) => state.seleccionarComida);
    const pedidos = useOrder((state) => state.pedidos);
    const eliminar = useOrder((state) => state.eliminar);

    const [modalLogin, setModalLogin] = useState(false);

    const user = useAuthStore((state) => state.user);
    const { hash } = useLocation();
    const [datosProductos, setDatosProductos] = useState([]);
    const [productosPromocion, setProductosPromocion] = useState([]);

    const obtenerProductos = async () => {
    try {
        const [respProductos, respPromocion] = await Promise.all([
        axios.get("https://restaurante-nwzo.onrender.com/productos/productosYcategoria"),
        axios.get("https://restaurante-nwzo.onrender.com/productos/con-promocion"),
        ]);

        setDatosProductos(respProductos.data);
        setProductosPromocion(respPromocion.data);
    } catch (error) {
        console.error("error de busqueda de productos: ", error.response?.data);
    }
    };

    useEffect(() => {
    obtenerProductos();
    }, []);

    useEffect(() => {
        if (hash) {
        const el = document.getElementById(hash.slice(1)); // quita el "#"
        el?.scrollIntoView({ behavior: "smooth" });
        } else {
        window.scrollTo(0, 0);
        }
    }, [hash]);




    const handleAgregarPedido = (producto) => {
        if(!user){
            setModalLogin(true);
        }
        agregar({
                id: producto.id_producto,
                nombre: producto.nombre,
                precio: producto.precio,
                imagen: producto.imagen,
                id_usuario: user.id_usuario
            });
    };


    const { success, setVisibleToggleOrder, setHiddenToggleOrder } = useOrders();

    return (
        <div>
        {/* Banner de bienvenida - seccion visualizada por cualquier tipo de usuario */}
        
        <div className="rounded-b-3xl overflow-hidden flex justify-center relative w-full top-0 left-0 z-10 ">
            <img src={logo2} alt="" className="w-full h-full " />
            <div className="bg-black/50 absolute inset-0 opacity-100 rounded-b-2xl px-7">
                <div className="w-1/2 h-full p-4 flex flex-col justify-center items-center gap-6">
                    <div className="gap-2">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 leading-tight">
                            Restaurante Boyaca
                        </h2>
                        <h2 className="mi-letra-carta italic text-4xl sm:text-5xl text-zinc-100 leading-snug">
                            Como te gusta a ti...
                        </h2>
                        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-md">
                            Disfruta de recetas tradicionales preparadas al momento, con
                            porciones generosas y opciones para todos los gustos.
                        </p>
                        <div className="flex justify-start gap-9 my-6">
                            <NavLink
                                to="/contactanos"
                                className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors shadow-sm">
                                Contactenos
                            </NavLink>
                            <NavLink
                                to="/home#menu"
                                className="px-6 py-3 rounded-lg bg-transparent hover:bg-black/65 text-white border border-white font-medium text-sm transition-colors shadow-sm">
                                Nuestro Menu
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Servicios ofrecidos en el restaurante */}
        <section className="max-w-7xl mx-auto my-20 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {BENEFICIOS.map(({ id, titulo, descripcion, Icono }) => (
                <div
                key={id}
                className="group relative bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-sm hover:shadow-md hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-5"
                >
                {/* Contenedor del ícono */}
                <span className="shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                    <Icono size={30} strokeWidth={1.75} />
                </span>

                {/* Texto */}
                <div className="space-y-1.5">
                    <h4 className="font-sans font-bold text-lg text-zinc-900 group-hover:text-amber-600 transition-colors">
                    {titulo}
                    </h4>
                    <p className="font-sans text-sm text-zinc-500 leading-relaxed">
                    {descripcion}
                    </p>
                </div>
                </div>
            ))}
            </div>
        </section>


        <section className="relative h-125 w-full [clip-path:inset(0_0_0_0)] py-28 px-[4%] min-h-screen">
            <div
            className="fixed inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${fondo})` }}
            >
            <div className="absolute inset-0 bg-black/65 mt-12">
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-4 py-24">
                <h2 className="mi-letra-carta italic text-6xl font-bold text-center my-8">
                    Especial Hoy
                </h2>

                    {/* platillos especiales */}

                    <div className="flex flex-row gap-5">
                        {productosPromocion.map((plato, index) => {
                            
                        return (
                            <div
                                key={plato.id_producto ?? index}
                                className="group flex w-64 flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
                                >
                                {/* Imagen */}
                                <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                                    {plato.url_imagen ? (
                                    <img
                                        src={plato.url_imagen}
                                        alt={plato.nombre}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    ) : (
                                    <div className="flex h-full items-center justify-center font-sans text-sm text-gray-400">
                                        Sin imagen
                                    </div>
                                    )}

                                    {/* Etiqueta de descuento (solo si existe) */}
                                    {plato.descuento ? (
                                    <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 font-sans text-xs font-semibold text-white shadow">
                                        {plato.descuento}
                                    </span>
                                    ) : null}
                                </div>

                                {/* Contenido */}
                                <div className="flex flex-1 flex-col gap-1 p-4">
                                    <h3 className="font-sans text-lg font-semibold leading-tight text-black">
                                    {plato.nombre}
                                    </h3>

                                    {plato.promocion && (
                                    <p className="line-clamp-2 font-sans text-sm font-light text-gray-600">
                                        {plato.promocion}
                                    </p>
                                    )}

                                    {/* Precio y botón */}
                                    <div className="mt-auto flex items-center justify-between pt-3">
                                    <p className="font-sans text-xl font-bold text-amber-600">
                                        {plato.precio} <span className="text-sm font-normal">Bs</span>
                                    </p>

                                    <button
                                        type="button"
                                        aria-label={`Agregar ${plato.nombre}`}
                                        onClick={() => {
                                            handleAgregarPedido(plato);
                                            setVisibleToggleOrder();
                                            seleccionarComida(plato)
                                        }}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-black transition-colors duration-200 hover:bg-amber-500"
                                    >
                                        <FaPlus size={16} />
                                    </button>
                                    </div>
                                </div>
                                </div>
                        );
                        })}
                    </div>
                    </div>
                </div>
            </div>
        </section>

        {/* productos clasificados por categoria */}
        
        <section id="menu">
            <div className="py-24 px-[4%] bg-gray-100">
                <h2 className="mi-letra-carta italic text-6xl font-bold text-center my-8">Menu</h2>
            <div className="flex justify-center items-center gap-16">
                <button
                    type="button"
                    onClick={() => setCategoryFood("todos")}
                    className={`flex flex-col justify-center items-center h-fit transition-colors ${
                    categoryFood === "todos" ? "text-orange-500" : "text-black"
                    }`}
                >
                    <IoFastFoodOutline size={60} />
                    <p className="font-sans mt-1">TODOS</p>
                </button>
                <button
                    type="button"
                    onClick={() => setCategoryFood("comidas")}
                    className={`flex flex-col justify-center items-center h-fit transition-colors ${
                    categoryFood === "comidas" ? "text-orange-500" : "text-black"
                    }`}
                >
                    <RiServiceBellLine size={60} />
                    <p className="font-sans mt-1">COMIDAS</p>
                </button>
                <button
                    type="button"
                    onClick={() => setCategoryFood("bebidas")}
                    className={`flex flex-col justify-center items-center h-fit transition-colors ${
                    categoryFood === "bebidas" ? "text-orange-500" : "text-black"
                    }`}
                >
                    <LiaGlassMartiniAltSolid size={60} />
                    <p className="font-sans mt-1">BEBIDAS</p>
                </button>
            </div>
            <div className="gap-8 my-5">
                <div className="grid grid-cols-2 gap-3">
                    {datosProductos.map((comida1, index1) => {
                    return (
                        comida1.categoria === categoryFood && (
                        <div
                            key={index1}
                            className="bg-gray-100 h-fit rounded-md w-fit flex flex-row gap-5 items-center p-7 hover:bg-white hover:shadow-lg transition-all duration-500"
                        >
                            <span className="flex justify-center my-6 mx-3">
                            <div className="rounded-full overflow-hidden">
                                <img src={comida1.url_imagen} alt="" width={90} />
                            </div>
                            </span>
                            <div className="flex flex-col">
                            <div className="flex justify-between items-center p-2">
                                <p className="font-sans font-bold text-xl text-center hover:text-orange-500 transition-all duration-500">
                                {comida1.nombre}
                                </p>
                                <p className="font-bold text-yellow-500 font-sans text-center">
                                {comida1.precio} Bs
                                </p>
                            </div>
                            <p className="font-sans">{comida1.descripcion}</p>
                            <div>
                                <div
                                onClick={() => {
                                    handleAgregarPedido(comida1);
                                    setVisibleToggleOrder();
                                    seleccionarComida(comida1)
                                }}
                                className="font-sans text-sm border-b border-amber-500 text-amber-500 inline"
                                >
                                realizar pedido
                                </div>
                            </div>
                            </div>
                        </div>
                        )
                    );
                    })}
                    {datosProductos.map((comida2, index2) => {
                    return (
                        categoryFood === "todos" && (
                        <div key={index2} className="bg-gray-100 h-fit rounded-md w-fit flex flex-row gap-5 items-center p-7 hover:bg-white hover:shadow-lg transition-all duration-500">
                            <span className="flex justify-center my-6 mx-3">
                            <div className="rounded-full overflow-hidden">
                                <img src={comida2.url_imagen} alt="" width={90} height={90}/>
                            </div>
                            </span>
                            <div className="flex flex-col">
                            <div className="flex justify-between items-center p-2">
                                <p className="font-sans font-bold text-xl text-center hover:text-orange-500 transition-all duration-500">
                                {comida2.nombre}
                                </p>
                                <p className="font-bold text-yellow-500 font-sans text-center">
                                {comida2.precio} Bs
                                </p>
                            </div>
                            <p className="font-sans">{comida2.descripcion}</p>
                            <div>
                                <div
                                onClick={() => {
                                    handleAgregarPedido(comida2);
                                    setVisibleToggleOrder();
                                    seleccionarComida(comida2)
                                }}
                                className="font-sans text-sm border-b border-amber-500 text-amber-500 inline"
                                >
                                realizar pedido
                                </div>
                            </div>
                            </div>
                        </div>
                        )
                    );
                    })}
                </div>
            </div>
        </div>
        {modalLogin && (
            <div className="fixed bottom-4 right-4 z-20 w-full h-full rounded-2xl border border-slate-200 bg-black/70 p-5 shadow-xl flex justify-center items-center translate-y-5 translate-x-4">
                <div className="p-6 bg-white flex justify-center rounded-2xl flex-col">
                    <p className="py-3.5">Inicia Sesion o crea un nueva Cuenta!</p>
                    <button
                    onClick={()=>{setModalLogin(false); }}
                    className="cursor-pointer rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200">Ok!
                    </button>
                </div>
            </div>
        )}
        {success && (
            <div className="fixed bottom-4 right-4 z-20 w-full h-full rounded-2xl border border-slate-200 bg-black/70 p-5 shadow-xl flex justify-center items-center translate-y-5 translate-x-4">
                {
                                pedidos.map((pedido, index)=>{
                                    if(pedido.id == comidaSeleccionada.id_producto){
                                    return (
                                        <div key={index} className="flex flex-col p-11 rounded-3xl bg-white">
                                            <div className='flex justify-center my-6 mx-3'><div className='rounded-full overflow-hidden'><img src={pedido.imagen} alt="" width={90}/></div></div>
                                            <div className="text-center font-sans font-thin text-xl">{pedido.nombre}</div>
                                            <div className="text-center font-sans font-thin text-xl">{pedido.precio} Bs</div>
                                            <div className="text-center font-sans font-thin text-xl">{pedido.cantidad}</div>

                                            <div className='flex gap-4'>
                                            <button
                                                onClick={()=>{setHiddenToggleOrder(); eliminar(index)}}
                                                className="cursor-pointer rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
                                                >
                                                Cancelar
                                            </button>
                                            <button
                                                onClick={setHiddenToggleOrder}
                                                className="cursor-pointer rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-amber-400"
                                                >
                                                Continuar
                                                </button>
                                            </div>
                                        </div>
                                    )
                                }})
                }
            </div>
        )}
        </section>
        </div>
    );
};

export default Home;
