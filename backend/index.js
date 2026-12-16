import express from 'express';
import PDFDocument from "pdfkit";
import cors from 'cors';
import { dibujarResumenIngresos, dibujarTabla, dibujarTablaInsumos } from './utilidades/DibujarTabla.js';

import {pool} from './config/bd.js'
import { empleadoRutas } from './rutas/empleadoRutas.js';
import { usuarioRutas } from './rutas/usuarioRutas.js';
import { accesoRutas } from './rutas/accesoRutas.js'
import { compraRutas } from './rutas/compraRutas.js'
import { entradaInsumoRutas } from './rutas/entradaInsumoRutas.js'
import { insumoRutas } from './rutas/insumoRutas.js'
import { productoInsumoRutas } from './rutas/productoInsumoRutas.js'
import { productoPromocionRutas } from './rutas/productoPromocionRutas.js'
import { productoRutas } from './rutas/productoRutas.js'
import { promocionRutas } from './rutas/promocionRutas.js'
import { reservaRutas } from './rutas/reservaRutas.js'
import { servicioRutas } from './rutas/servicioRutas.js'
import { detalleCompraRutas } from './rutas/detalleCompraRutas.js';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './swagger-output.json' with { type: 'json' };
const app = express();
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 3001;
app.use('/empleados', empleadoRutas);
app.use('/usuarios', usuarioRutas);
app.use('/accesos', accesoRutas);


app.use('/compras', compraRutas);
app.use('/entrada-insumos', entradaInsumoRutas);
app.use('/insumos', insumoRutas);
app.use('/producto-insumos', productoInsumoRutas);
app.use('/producto-promociones', productoPromocionRutas);
app.use('/productos', productoRutas);
app.use('/promociones', promocionRutas);
app.use('/reservas', reservaRutas);
app.use('/servicios', servicioRutas);
app.use('/detalle-compras', detalleCompraRutas)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.get("/reporte-pdf", async (req, res) => {
  try {
    // 1. Obtén los datos de tu BD antes de abrir/escribir el PDF
    // Ejemplo con mysql2/promise o pg:
    // const [filas] = await db.query("SELECT id_compra, modalidad, direccion FROM compras");
    const [filas] = await pool.query(`
        SELECT c.id_compra,
            DATE_FORMAT(c.fecha_hora, '%Y-%m-%d %H:%i:%s') AS fecha_hora,
            c.modalidad,
            c.id_usuario,
            u.nickname,
            e.id_empleado,
            NULLIF(CONCAT_WS(' ', pe.nombre, pe.paterno, pe.materno), '') AS delivery,
            c.direccion,
            DATE_FORMAT(c.hsalida, '%Y-%m-%d %H:%i:%s') AS hsalida,
            DATE_FORMAT(c.hentrega, '%Y-%m-%d %H:%i:%s') AS hentrega
        FROM compra c
        INNER JOIN usuario u ON u.id_usuario = c.id_usuario
        LEFT JOIN empleado e ON e.id_empleado = c.id_empleado
                            AND e.rol_interno = 'delivery'
        LEFT JOIN persona pe ON pe.id_persona = e.id_empleado
        `);
    
    const [resp2] = await pool.query(`
        select sum(producto) as totalIngresos
        from (  select c.id_compra, (d.cantidad * p.precio) as producto 
		        from compra c join detalle_compra d on c.id_compra=d.id_compra
                                join producto p on d.id_producto=p.id_producto
                group by c.id_compra
                order by c.id_compra) as SUB`);
    const totalIngresos = Number(resp2[0]?.totalIngresos ?? 0);

        const [resp3] = await pool.query(`
        select i.nombre, i.precio, i.stock, (precio*stock) as gasto
from insumo i join entrada_insumo e on i.id_insumo = e.id_insumo`);

const filasInsumos = resp3; // filas devueltas por pool.query(...)

const totalGastos = filasInsumos.reduce(
  (acc, item) => acc + Number(item.gasto ?? 0),
  0
);

    const doc = new PDFDocument({ margin: 40 });

    // 2. Envía las cabeceras y conecta el stream a la respuesta
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=reporte.pdf");
    doc.pipe(res);

    // 3. Título y fecha
    doc.fontSize(16).text("Reporte de Compras");
    doc.moveDown(0.5);
    doc.fontSize(10).text(`Generado: ${new Date().toLocaleString("es-BO")}`);
    doc.moveDown();

    // 4. Recorre los resultados de la consulta
    if (filas.length === 0) {
      doc.fontSize(12).text("No hay registros para mostrar.");
    } else {
      const columnas = [
        { titulo: "Nro.",       campo: "id_compra",  ancho: 40  },
        { titulo: "Fecha",      campo: "fecha_hora", ancho: 100 },
        { titulo: "Modalidad",  campo: "modalidad",  ancho: 80  },
        { titulo: "Cliente",    campo: "nickname",   ancho: 100 },
        { titulo: "Delivery",   campo: "delivery",   ancho: 130 },
        { titulo: "Dirección",  campo: "direccion",  ancho: 312 },
    ];

        dibujarTabla(doc, columnas, filas);
        dibujarResumenIngresos(doc, totalIngresos);
        dibujarTablaInsumos(doc, filasInsumos);
        }
    doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .text(
    `Total Gastos Insumos: Bs ${totalGastos.toLocaleString("es-BO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
    40,
    doc.y + 8
  );

    // 5. Cierra el documento
    doc.end();
  } catch (error) {
    console.error("Error al generar reporte:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: "No se pudo generar el PDF" });
    }
  }
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
