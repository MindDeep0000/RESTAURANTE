import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

// Un cliente es "recurrente" si tiene al menos esta cantidad de compras
const COMPRAS_PARA_SER_RECURRENTE = 3;

/* -------------------------------------------------------------------------- */
/*  Utilidades de fecha                                                        */
/* -------------------------------------------------------------------------- */

// Convierte el valor de la base de datos en Date.
// Devuelve null si está vacío o es "0000-00-00 00:00:00" (es decir, todavía no ocurrió).
function convertirFecha(valor) {
    if (!valor) return null;
    if (String(valor).startsWith("0000")) return null;

    const fecha = new Date(String(valor).replace(" ", "T"));
    if (isNaN(fecha.getTime())) return null;

    return fecha;
}

// Fecha como texto "YYYY-MM-DD"
function claveDia(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${fecha.getFullYear()}-${mes}-${dia}`;
}

// Fecha y hora para mostrar en pantalla. Si no hay fecha, indica que está pendiente.
function textoFechaHora(valor) {
    const fecha = convertirFecha(valor);
    if (!fecha) return "Pendiente";
    return fecha.toLocaleString("es-BO", { dateStyle: "short", timeStyle: "short" });
}

/* -------------------------------------------------------------------------- */
/*  Estado de una compra                                                       */
/* -------------------------------------------------------------------------- */

// Solo las compras virtuales (delivery) tienen estado de entrega
function estadoDeEntrega(compra) {
    if (compra.modalidad !== "virtual") return null;
    if (convertirFecha(compra.hentrega)) return "Entregado";
    if (convertirFecha(compra.hsalida)) return "En camino";
    return "Por despachar";
}

function claseDelEstado(estado) {
    if (estado === "Entregado") return "bg-emerald-100 text-emerald-800";
    if (estado === "En camino") return "bg-amber-100 text-amber-800";
    if (estado === "Por despachar") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-700"; // Presencial
}

function estaPendiente(compra) {
    const estado = estadoDeEntrega(compra);
    return estado === "Por despachar" || estado === "En camino";
}

/* -------------------------------------------------------------------------- */
/*  Cálculos para los gráficos y filtros                                       */
/* -------------------------------------------------------------------------- */

// Nicknames con COMPRAS_PARA_SER_RECURRENTE compras o más
function obtenerClientesRecurrentes(compras) {
    const cantidadPorCliente = {};
    for (const compra of compras) {
        cantidadPorCliente[compra.nickname] = (cantidadPorCliente[compra.nickname] || 0) + 1;
    }
    return Object.keys(cantidadPorCliente).filter(
        (nickname) => cantidadPorCliente[nickname] >= COMPRAS_PARA_SER_RECURRENTE
    );
}

function comprasPorDia(compras) {
    const cantidades = {};
    for (const compra of compras) {
        const fecha = convertirFecha(compra.fecha_hora);
        if (!fecha) continue;
        const dia = claveDia(fecha);
        cantidades[dia] = (cantidades[dia] || 0) + 1;
    }
    return Object.keys(cantidades)
        .sort()
        .map((dia) => ({
            etiqueta: `${dia.slice(8)}/${dia.slice(5, 7)}`, // "DD/MM"
            compras: cantidades[dia],
        }));
}

function comprasPorMes(compras) {
    const cantidades = {};
    for (const compra of compras) {
        const fecha = convertirFecha(compra.fecha_hora);
        if (!fecha) continue;
        const mes = claveDia(fecha).slice(0, 7); // "YYYY-MM"
        cantidades[mes] = (cantidades[mes] || 0) + 1;
    }
    return Object.keys(cantidades)
        .sort()
        .map((mes) => ({
            etiqueta: MESES[Number(mes.slice(5)) - 1],
            compras: cantidades[mes],
        }));
}

function comprasPorDiaDeSemana(compras) {
    const dias = DIAS_SEMANA.map((etiqueta) => ({ etiqueta, compras: 0 }));
    for (const compra of compras) {
        const fecha = convertirFecha(compra.fecha_hora);
        if (!fecha) continue;
        // getDay(): domingo = 0. Con +6 y %7 la semana empieza en lunes.
        const posicion = (fecha.getDay() + 6) % 7;
        dias[posicion].compras += 1;
    }
    return dias;
}

// Para ordenar: tiempo en milisegundos (0 si no tiene fecha)
function tiempoDe(compra) {
    const fecha = convertirFecha(compra.fecha_hora);
    return fecha ? fecha.getTime() : 0;
}

/* -------------------------------------------------------------------------- */
/*  Componentes pequeños                                                       */
/* -------------------------------------------------------------------------- */

function Kpi({ nombre, valor, color }) {
    return (
        <div className="border border-gray-300 bg-white flex-1 min-w-40">
            <div className="px-3 py-1.5 text-white text-sm font-medium" style={{ backgroundColor: color }}>
                {nombre}
            </div>
            <div className="px-3 py-2 font-bold bg-gray-100 text-gray-800 truncate">{valor}</div>
        </div>
    );
}

function Grafico({ titulo, data, color, acciones }) {
    return (
        <div className="bg-white border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3 gap-2">
                <h4 className="font-semibold text-gray-700 text-sm">{titulo}</h4>
                {acciones}
            </div>
            <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="etiqueta" tickLine={false} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} width={50} fontSize={12} allowDecimals={false} />
                        <Tooltip formatter={(valor) => `${valor} compras`} />
                        <Bar dataKey="compras" fill={color} radius={[3, 3, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

// Recuadro blanco con título para agrupar filtros
function GrupoFiltro({ titulo, children }) {
    return (
        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-3 text-sm">{titulo}</h3>
            <div className="space-y-2.5 text-sm text-gray-600">{children}</div>
        </div>
    );
}

function Casilla({ texto, marcada, onCambio }) {
    return (
        <label className="flex items-center gap-2.5 cursor-pointer hover:text-amber-600">
            <input
                type="checkbox"
                checked={marcada}
                onChange={onCambio}
                className="rounded border-gray-300 text-amber-500 focus:ring-amber-500 w-4 h-4"
            />
            <span>{texto}</span>
        </label>
    );
}

function Selector({ valor, onCambio, children }) {
    return (
        <select
            value={valor}
            onChange={(e) => onCambio(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
            {children}
        </select>
    );
}

function TarjetaCompra({ compra }) {
    const [mostrarDetalles, setMostrarDetalles] = useState(true);

    const esVirtual = compra.modalidad === "virtual";
    const estado = estadoDeEntrega(compra);

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 hover:border-amber-500 transition-all">
            {/* Compra y cliente */}
            <div className="w-full md:w-auto">
                <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block"></span>
                    <h4 className="font-bold text-gray-800 text-base">Compra #{compra.id_compra}</h4>
                </div>
                <div className="text-xs text-gray-500 space-y-0.5">
                    <p>Cliente: {compra.nickname}</p>
                    <p>{esVirtual ? "Pedido virtual (delivery)" : "Compra presencial"}</p>
                </div>
            </div>

            {/* Detalles */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-gray-600 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
                {mostrarDetalles && (
                    <>
                        <div className="flex flex-col gap-1">
                            <span>
                                <strong className="text-gray-700">Fecha y hora:</strong>{" "}
                                {textoFechaHora(compra.fecha_hora)}
                            </span>
                            {esVirtual ? (
                                <span>
                                    <strong className="text-gray-700">Dirección:</strong> {compra.direccion || "—"}
                                </span>
                            ) : (
                                <span>
                                    <strong className="text-gray-700">Lugar:</strong> {compra.direccion || "—"}
                                </span>
                            )}
                        </div>

                        {esVirtual && (
                            <div className="flex flex-col gap-1">
                                <span>
                                    <strong className="text-gray-700">Delivery:</strong> {compra.delivery || "Sin asignar"}
                                </span>
                                <span>
                                    <strong className="text-gray-700">Salida:</strong> {textoFechaHora(compra.hsalida)}
                                </span>
                                <span>
                                    <strong className="text-gray-700">Entrega:</strong> {textoFechaHora(compra.hentrega)}
                                </span>
                            </div>
                        )}
                    </>
                )}
                <button
                    onClick={() => setMostrarDetalles(!mostrarDetalles)}
                    className="text-amber-600 hover:text-amber-700 font-medium underline text-left"
                >
                    {mostrarDetalles ? "Ocultar detalles" : "Ver detalles"}
                </button>
            </div>

            {/* Estado */}
            <div className="flex items-center justify-between md:flex-col md:items-end w-full md:w-auto gap-2">
                <span className={`text-xs font-bold px-2 py-1 rounded ${claseDelEstado(estado)}`}>
                    {estado || "Presencial"}
                </span>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*  Pantalla de compras                                                        */
/* -------------------------------------------------------------------------- */

export default function FoodSales() {
    // Datos del backend
    const [compras, setCompras] = useState(null);
    const [error, setError] = useState(false);

    // Filtros
    const [texto, setTexto] = useState("");
    const [modalidad, setModalidad] = useState("");
    const [periodo, setPeriodo] = useState("");
    const [orden, setOrden] = useState("");
    const [soloPendientes, setSoloPendientes] = useState(false);
    const [soloRecurrentes, setSoloRecurrentes] = useState(false);

    // Gráfico de compras: por día o por mes
    const [vistaGrafico, setVistaGrafico] = useState("dia");

    // Campos de cada compra:
    // id_compra, fecha_hora, modalidad ("virtual" | "presencial"), id_usuario, nickname,
    // id_empleado, delivery (nombre del repartidor), direccion, hsalida, hentrega
    async function cargarCompras() {
        try {
            const respuesta = await axios.get("https://restaurante-nwzo.onrender.com/compras");
            setCompras(respuesta.data);
        } catch (err) {
            console.error(err);
            setError(true);
        }
    }

    useEffect(() => {
        cargarCompras();
    }, []);

    if (error) return <p className="p-6">Error al cargar las compras</p>;
    if (!compras) return <p className="p-6">Cargando...</p>;

    function limpiarFiltros() {
        setTexto("");
        setModalidad("");
        setPeriodo("");
        setOrden("");
        setSoloPendientes(false);
        setSoloRecurrentes(false);
    }

    /* ------------------------- Aplicar filtros ------------------------ */
    const hoy = claveDia(new Date());
    const recurrentes = obtenerClientesRecurrentes(compras);
    const busqueda = texto.trim().toLowerCase();

    const visibles = compras.filter((compra) => {
        const fecha = convertirFecha(compra.fecha_hora);

        if (busqueda) {
            const textoDeLaCompra = `${compra.nickname} ${compra.delivery || ""} ${compra.direccion || ""}`.toLowerCase();
            if (!textoDeLaCompra.includes(busqueda)) return false;
        }

        if (modalidad && compra.modalidad !== modalidad) return false;

        if (periodo === "hoy" && (!fecha || claveDia(fecha) !== hoy)) return false;
        if (periodo === "mes" && (!fecha || claveDia(fecha).slice(0, 7) !== hoy.slice(0, 7))) return false;

        if (soloPendientes && !estaPendiente(compra)) return false;
        if (soloRecurrentes && !recurrentes.includes(compra.nickname)) return false;

        return true;
    });

    if (orden === "recientes") {
        visibles.sort((a, b) => tiempoDe(b) - tiempoDe(a));
    }
    if (orden === "antiguas") {
        visibles.sort((a, b) => tiempoDe(a) - tiempoDe(b));
    }

    /* ------------------------- Resumen de lo que se muestra ------------------------ */
    const cantidadPresenciales = visibles.filter((compra) => compra.modalidad === "presencial").length;
    const cantidadVirtuales = visibles.filter((compra) => compra.modalidad === "virtual").length;
    const cantidadPendientes = visibles.filter(estaPendiente).length;

    const datosGraficoCompras = vistaGrafico === "dia" ? comprasPorDia(visibles) : comprasPorMes(visibles);

    return (
        <>
            <div className="w-full h-26.25 bg-white"></div>

            <section className="min-h-screen bg-gray-50 font-sans px-4 md:px-7">
                <div className="max-w-7xl mx-auto w-full px-4 py-8">
                    {/* Resumen */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Resumen de las compras mostradas</h3>
                    <div className="flex flex-wrap gap-1 mb-3">
                        <Kpi nombre="Compras" valor={visibles.length} color="#2662E0" />
                        <Kpi nombre="Presenciales" valor={cantidadPresenciales} color="#AD5500" />
                        <Kpi nombre="Virtuales (delivery)" valor={cantidadVirtuales} color="#007D29" />
                        <Kpi nombre="Entregas pendientes" valor={cantidadPendientes} color="#AB5313" />
                    </div>

                    {/* Gráficos */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mb-10">
                        <Grafico
                            titulo="Concurrencia durante la semana (compras por día)"
                            data={comprasPorDiaDeSemana(visibles)}
                            color="#F59E0B"
                        />
                        <Grafico
                            titulo={vistaGrafico === "dia" ? "Compras por día" : "Compras por mes"}
                            data={datosGraficoCompras}
                            color="#2662E0"
                            acciones={
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => setVistaGrafico("dia")}
                                        aria-pressed={vistaGrafico === "dia"}
                                        className={`px-3 h-8 rounded-[5px] border text-xs ${
                                            vistaGrafico === "dia"
                                                ? "bg-amber-500 border-amber-500 text-white font-semibold"
                                                : "bg-white border-gray-400 text-gray-700 hover:border-amber-500"
                                        }`}
                                    >
                                        Día
                                    </button>
                                    <button
                                        onClick={() => setVistaGrafico("mes")}
                                        aria-pressed={vistaGrafico === "mes"}
                                        className={`px-3 h-8 rounded-[5px] border text-xs ${
                                            vistaGrafico === "mes"
                                                ? "bg-amber-500 border-amber-500 text-white font-semibold"
                                                : "bg-white border-gray-400 text-gray-700 hover:border-amber-500"
                                        }`}
                                    >
                                        Mes
                                    </button>
                                </div>
                            }
                        />
                    </div>

                    {/* Búsqueda */}
                    <div className="flex justify-center mb-10">
                        <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm w-full max-w-2xl p-1.5 focus-within:border-amber-500">
                            <input
                                type="text"
                                value={texto}
                                onChange={(e) => setTexto(e.target.value)}
                                placeholder="Buscar por cliente, delivery o dirección"
                                className="grow px-4 py-2 text-gray-700 outline-none text-sm bg-transparent"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Filtros */}
                        <div className="space-y-6">
                            <button
                                onClick={limpiarFiltros}
                                className="text-sm text-amber-600 hover:text-amber-700 underline"
                            >
                                Limpiar filtros
                            </button>

                            <GrupoFiltro titulo="Modalidad">
                                <Selector valor={modalidad} onCambio={setModalidad}>
                                    <option value="">Todas</option>
                                    <option value="presencial">Presencial</option>
                                    <option value="virtual">Virtual (delivery)</option>
                                </Selector>
                            </GrupoFiltro>

                            <GrupoFiltro titulo="Compras por período">
                                <Selector valor={periodo} onCambio={setPeriodo}>
                                    <option value="">Todas</option>
                                    <option value="hoy">Compras de hoy</option>
                                    <option value="mes">Compras de este mes</option>
                                </Selector>
                            </GrupoFiltro>

                            <GrupoFiltro titulo="Otras operaciones">
                                <Casilla
                                    texto="Entregas pendientes"
                                    marcada={soloPendientes}
                                    onCambio={() => setSoloPendientes(!soloPendientes)}
                                />
                                <Casilla
                                    texto={`Clientes recurrentes (${COMPRAS_PARA_SER_RECURRENTE}+ compras)`}
                                    marcada={soloRecurrentes}
                                    onCambio={() => setSoloRecurrentes(!soloRecurrentes)}
                                />
                            </GrupoFiltro>

                            <GrupoFiltro titulo="Ordenar">
                                <Selector valor={orden} onCambio={setOrden}>
                                    <option value="">Sin ordenar</option>
                                    <option value="recientes">Más recientes primero</option>
                                    <option value="antiguas">Más antiguas primero</option>
                                </Selector>
                            </GrupoFiltro>
                        </div>

                        {/* Listado de compras */}
                        <div className="lg:col-span-3 space-y-4">
                            {compras.length === 0 && (
                                <h2 className="text-center w-full font-medium">
                                    Todavía no se han registrado compras.
                                </h2>
                            )}

                            {compras.length > 0 && visibles.length === 0 && (
                                <h2 className="text-center w-full font-medium">
                                    Ninguna compra cumple estos filtros. Quita alguno para ver más resultados.
                                </h2>
                            )}

                            {visibles.map((compra) => (
                                <TarjetaCompra key={compra.id_compra} compra={compra} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}