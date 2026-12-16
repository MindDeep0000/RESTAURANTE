import { useMemo, useState } from "react";
import axios from 'axios';
import { FaPlus } from "react-icons/fa";
import { useEffect } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
    ResponsiveContainer,
    } from "recharts";

    /* ---------- Dashboard ---------- */
export default function Dashboard() {


    
        /* ---------- Datos de ejemplo (reemplazar por la API) ---------- */
    const MESES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
    ];

    const CATEGORIAS_INGRESO = [
    { nombre: "Comidas", icono: "🍽️", fondo: "bg-amber-500" },
    { nombre: "Sopas", icono: "🍲", fondo: "bg-red-500" },
    { nombre: "Bebidas", icono: "🥤", fondo: "bg-sky-500" },
    ];

    // Genera números repetibles por mes para que el ejemplo no cambie en cada render
    const semilla = (mes, n) => ((((mes + 3) * 9301 + n * 49297) % 233280) / 233280);

    /* ---------- Utilidades ---------- */
    const bs = (n) => `Bs ${n.toLocaleString("es-BO")}`;

    /* ---------- Componentes ---------- */
    function Grafico({ titulo, data, series }) {
        return (
            <div className="bg-white border border-gray-200 p-4 h-full">
            <h4 className="font-semibold text-gray-700 text-sm mb-3">{titulo}</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="semana" tickLine={false} />
                    <YAxis tickLine={false} axisLine={false} width={60} />
                    <Tooltip formatter={(v) => bs(v)} />
                    {series.length > 1 && <Legend />}
                    {series.map((s) => (
                    <Bar key={s.key} dataKey={s.key} name={s.nombre} fill={s.color} radius={[3, 3, 0, 0]} />
                    ))}
                </BarChart>
                </ResponsiveContainer>
            </div>
            </div>
        );
    }

    function Circulo({ icono }) {
        return (
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mb-2">
            {icono}
            </div>
        );
    }

    function TarjetaIngreso({ item }) {
        return (
            <div className={`${item.fondo} text-white flex flex-col items-center py-4 px-2`}>
            <Circulo icono={item.icono} />
            <span className="font-semibold">{item.nombre}</span>
            <span className="font-semibold">{bs(item.monto)}</span>
            <span className="text-sm opacity-90">{item.porcentaje.toFixed(1)}% de los ingresos</span>
            </div>
        );
    }

    function TarjetaGasto({ fondo, icono, titulo, filas }) {
        return (
            <div className={`${fondo} text-white flex flex-col items-center py-4 px-3`}>
                <Circulo icono={icono} />
                <span className="font-semibold mb-2">{titulo}</span>
                <dl className="w-full text-sm space-y-1">
                    {filas.map((f) => (
                    <div key={f.etiqueta} className="flex justify-between gap-3">
                        <dt className="opacity-90">{f.etiqueta}</dt>
                        <dd className="font-semibold">{f.valor}</dd>
                    </div>
                    ))}
                </dl>
            </div>
        );
    }

    function Kpi({ nombre, valor, color }) {
        return (
            <div className="border border-gray-300 bg-white flex-1 min-w-40">
                <div className="px-3 py-1.5 text-white text-sm font-medium" style={{ backgroundColor: color }}>
                    {nombre}
                </div>
                <div className="px-3 py-2 font-bold bg-gray-100 text-gray-800">{valor}</div>
            </div>
        );
    }
        


        const [datos, setDatos] = useState(null);
        const [error, setError] = useState(false);
        const [mes, setMes] = useState(new Date().getMonth());
        const [generando, setGenerando] = useState(false);


        useEffect(() => {
            const cargarDatos = async () => {
                try {
                    const [ingresosRes, gastosRes, empleadosRes, ingresosCatRes] = await Promise.all([
                        axios.get("https://restaurante-nwzo.onrender.com/compras/ingresos"),
                        axios.get("https://restaurante-nwzo.onrender.com/compras/gastos"),
                        axios.get("https://restaurante-nwzo.onrender.com/empleados/gastosEmpleados"),
                        axios.get("https://restaurante-nwzo.onrender.com/compras/ingresosCategorias"),
                    ]);

                    setDatos({
                        ingresoTotal: Number(ingresosRes.data.total),
                        gastoTotal: Number(gastosRes.data.totalGastos),
                        numEmp: Number(empleadosRes.data.num_emp),
                        totalSueldo: Number(empleadosRes.data.total_sueldo),
                        ingresoPorCategoria: ingresosCatRes.data
                    });
                } catch (err) {
                    console.error(err);
                    setError(true);
                }
            };

            cargarDatos();
        }, []);



        function datosDelMes(mes) {
            // Ingresos por categoría
            const ingresos = datos.ingresoTotal;
            const catIngresos = CATEGORIAS_INGRESO.map((c) => {
                const encontrada = datos.ingresoPorCategoria.find(
                    (x) => x.nombreCategoria.toLowerCase() === c.nombre.toLowerCase()
                );
                const monto = Number(encontrada?.totalComprado ?? 0);

                return {
                    ...c,
                    monto,
                    porcentaje: ingresos > 0 ? (monto / ingresos) * 100 : 0,
                };
            });

            // Personal: cantidad de empleados y suma de salarios
            const empleados = datos.numEmp
            const planilla = datos.totalSueldo;

            // Insumos: lo que entró al stock y lo que se usó, por semana
            const insumosEntro = Math.round(ingresos * (0.25 + semilla(mes, 2) * 0.1));
            const semanas = [1, 2, 3, 4].map((s) => {
                const entro = Math.round((insumosEntro / 4) * (0.85 + semilla(mes, s + 30) * 0.3));
                const usado = Math.round(entro * (0.8 + semilla(mes, s + 40) * 0.18));
                return { semana: `Sem ${s}`, entro, usado };
            });
            const entroTotal = semanas.reduce((a, s) => a + s.entro, 0);
            const usadoTotal = semanas.reduce((a, s) => a + s.usado, 0);

            const gastos = datos.gastoTotal + planilla;
            const neto = ingresos - gastos;

            return {
                ingresos,
                gastos,
                neto,
                margen: (neto / ingresos) * 100,
                catIngresos,
                insumos: { entro: entroTotal, usado: usadoTotal, sobrante: entroTotal - usadoTotal },
                personal: { empleados, planilla },
                semIngresos: semanas.map((s, i) => ({
                semana: s.semana,
                ingresos: Math.round((ingresos / 4) * (0.8 + semilla(mes, i + 50) * 0.4)),
                })),
                semInsumos: semanas,
            };
        }

        const d = useMemo(() => (datos ? datosDelMes(mes) : null), [mes, datos]); 

        const generarPdf = async () => {
            if (generando) return;

            try {
                setGenerando(true);

                const res = await axios.get("https://restaurante-nwzo.onrender.com/reporte-pdf", {
                    responseType: "blob",          // necesario para recibir el archivo binario
                });

                const blob = new Blob([res.data], { type: "application/pdf" });
                const url = window.URL.createObjectURL(blob);

                const a = document.createElement("a");
                a.href = url;
                a.download = `reporte-${MESES[mes]}.pdf`;
                document.body.appendChild(a);
                a.click();
                a.remove();

                window.URL.revokeObjectURL(url);
            } catch (err) {
                console.error("Error al generar el PDF:", err);
                alert("No se pudo generar el reporte");
            } finally {
                setGenerando(false);
            }
        };

        if (error) return <p className="p-6">Error al cargar los datos</p>;
        if (!datos || !d) return <p className="p-6">Cargando...</p>;

        const hayPerdida = d.neto < 0;

         const kpis = [
        { nombre: "Ingresos totales", valor: bs(d.ingresos), color: "#2662E0" },
        { nombre: "Gastos totales", valor: bs(d.gastos), color: "#AD5500" },
        {
            nombre: hayPerdida ? "Pérdida neta" : "Beneficio neto",
            valor: bs(Math.abs(d.neto)),
            color: hayPerdida ? "#B3261E" : "#007D29",
        },
        { nombre: "Margen de beneficio", valor: `${d.margen.toFixed(1)}%`, color: "#AB5313" },
    ];

        return (
            <div className="w-full bg-gray-50 min-h-screen px-4 md:px-7 py-6 font-sans">
                {/* Cabecera y selector de mes */}
                <div className="w-full h-26.25 bg-white"></div>
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
                    <h3 className="text-xl font-bold text-gray-800 shrink-0">Reporte financiero</h3>
                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {MESES.map((nombre, i) => (
                        <button
                        key={nombre}
                        onClick={() => setMes(i)}
                        aria-pressed={mes === i}
                        className={`px-3 h-10 rounded-[5px] border text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-amber-500 ${
                            mes === i
                            ? "bg-amber-500 border-amber-500 text-white font-semibold"
                            : "bg-white border-gray-400 text-gray-700 hover:border-amber-500"
                        }`}
                        >
                        {nombre}
                        </button>
                    ))}
                    </div>
                </div>

                {/* KPIs */}
                <div className="flex flex-wrap gap-1 mb-8">
                    {kpis.map((k) => (
                        <Kpi key={k.nombre} {...k} />
                    ))}
                </div>

                {/* Ingresos y gastos */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-3 gap-y-3">
                    <h4 className="font-bold text-lg text-gray-800">Ingresos y ventas</h4>
                    <h4 className="font-bold text-lg text-gray-800 max-xl:order-3">Gastos y compras</h4>

                    <div className="grid grid-cols-3 gap-px bg-white">
                    {d.catIngresos.map((c) => (
                        <TarjetaIngreso key={c.nombre} item={c} />
                    ))}
                    </div>

                    <div className="grid grid-cols-2 gap-px bg-white max-xl:order-4">
                    <TarjetaGasto
                        fondo="bg-emerald-600"
                        icono="🥬"
                        titulo="Insumos (mes)"
                        filas={[
                        { etiqueta: "Entró", valor: bs(d.insumos.entro) },
                        { etiqueta: "Usado", valor: bs(d.insumos.usado) },
                        { etiqueta: "Sobrante", valor: bs(d.insumos.sobrante) },
                        ]}
                    />
                    <TarjetaGasto
                        fondo="bg-violet-600"
                        icono="👥"
                        titulo="Personal"
                        filas={[
                        { etiqueta: "Empleados", valor: d.personal.empleados },
                        
                        ]}
                    />
                    </div>
                        {/* { etiqueta: "Salarios", valor: bs(d.personal.planilla) }, */}
                    <Grafico
                    titulo={`Ingresos por semana, ${MESES[mes]}`}
                    data={d.semIngresos}
                    series={[{ key: "ingresos", nombre: "Ingresos", color: "#2662E0" }]}
                    />
                    <div className="max-xl:order-5">
                    <Grafico
                        titulo={`Insumos por semana: entró vs usado, ${MESES[mes]}`}
                        data={d.semInsumos}
                        series={[
                        { key: "entro", nombre: "Entró", color: "#059669" },
                        { key: "usado", nombre: "Usado", color: "#AD5500" },
                        ]}
                    />
                    </div>
                </div>

                {/* Graficos Estadisticos */}

                <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">REPORTES</h1>
                        <p className="text-gray-600 text-sm">Genera un reporte de tu negocio</p>
                    </div>
                
                    <button 
                    onClick={generarPdf}
                    type="button" className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-md"
                    >
                        <FaPlus className="w-4 h-4" />Generar
                    </button>
                </div>
            </div>
        );
    }