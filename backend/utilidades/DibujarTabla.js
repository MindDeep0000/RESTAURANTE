

export function dibujarTabla(doc, columnas, filas) {
  const xInicio = doc.page.margins.left;
  const padX = 5;
  const padY = 5;
  const altoEncabezado = 22;
  const anchoTotal = columnas.reduce((suma, c) => suma + c.ancho, 0);
  const limiteInferior = () => doc.page.height - doc.page.margins.bottom;

  const dibujarEncabezado = () => {
    const y = doc.y;
    doc.save().rect(xInicio, y, anchoTotal, altoEncabezado).fill("#18181b").restore();

    doc.font("Helvetica-Bold").fontSize(9).fillColor("#ffffff");
    let x = xInicio;
    columnas.forEach((c) => {
      doc.text(c.titulo, x + padX, y + 7, {
        width: c.ancho - padX * 2,
        lineBreak: false,
      });
      x += c.ancho;
    });

    doc.y = y + altoEncabezado;
    doc.fillColor("#000000");
  };

  dibujarEncabezado();

  filas.forEach((fila, i) => {
    doc.font("Helvetica").fontSize(9);

    // Valor de cada celda
    const celdas = columnas.map((c) => String(fila[c.campo] ?? "—"));

    // Altura de la fila = la celda más alta (por si la dirección ocupa varias líneas)
    const alturaTexto = Math.max(
      ...celdas.map((texto, idx) =>
        doc.heightOfString(texto, { width: columnas[idx].ancho - padX * 2 })
      )
    );
    const altoFila = alturaTexto + padY * 2;

    // Si no cabe, nueva página y se repite el encabezado
    if (doc.y + altoFila > limiteInferior()) {
      doc.addPage();
      dibujarEncabezado();
    }

    const y = doc.y;

    // Fondo alternado
    if (i % 2 === 0) {
      doc.save().rect(xInicio, y, anchoTotal, altoFila).fill("#f4f4f5").restore();
    }

    // Texto de cada celda
    doc.fillColor("#000000").font("Helvetica").fontSize(9);
    let x = xInicio;
    celdas.forEach((texto, idx) => {
      doc.text(texto, x + padX, y + padY, {
        width: columnas[idx].ancho - padX * 2,
      });
      x += columnas[idx].ancho;
    });

    // Línea inferior de la fila
    doc
      .save()
      .moveTo(xInicio, y + altoFila)
      .lineTo(xInicio + anchoTotal, y + altoFila)
      .strokeColor("#d4d4d8")
      .lineWidth(0.5)
      .stroke()
      .restore();

    doc.y = y + altoFila;
  });

  doc.x = xInicio; // restablece la posición horizontal
}

export function dibujarResumenIngresos(doc, totalIngresos) {
  const yActual = doc.y + 12;

  // Asegura espacio si está muy cerca del final de la página
  if (yActual + 40 > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }

  const y = doc.y + 12;
  const totalFormateado = totalIngresos.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .text(`Total Ingresos: Bs ${totalFormateado}`, 40, y);

  doc.font("Helvetica").fontSize(9);
  doc.moveDown(0.8);
}

export function dibujarTablaInsumos(doc, filas) {
  const inicioX = 40;
  let y = doc.y + 12;

  const columnas = [
    { titulo: "#", ancho: 28, key: "idx" },
    { titulo: "Insumo", ancho: 197, key: "nombre" },
    { titulo: "Precio", ancho: 90, key: "precio" },
    { titulo: "Stock", ancho: 80, key: "stock" },
    { titulo: "Gasto", ancho: 120, key: "gasto" },
  ];

  const dibujarEncabezado = () => {
    let x = inicioX;
    doc.font("Helvetica-Bold").fontSize(9);

    columnas.forEach((col) => {
      doc.text(col.titulo, x, y, { width: col.ancho, ellipsis: true });
      x += col.ancho;
    });

    y += 16;
    doc
      .moveTo(inicioX, y - 4)
      .lineTo(inicioX + columnas.reduce((acc, c) => acc + c.ancho, 0), y - 4)
      .stroke();

    doc.font("Helvetica").fontSize(8.5);
  };

  dibujarEncabezado();

  filas.forEach((fila, i) => {
    const registro = {
      idx: String(i + 1),
      nombre: fila.nombre ?? "—",
      precio: Number(fila.precio ?? 0).toFixed(2),
      stock: fila.stock ?? 0,
      gasto: `Bs ${Number(fila.gasto ?? 0).toFixed(2)}`,
    };

    const altoFila = 22;

    if (y + altoFila > doc.page.height - doc.page.margins.bottom) {
      doc.addPage();
      y = doc.page.margins.top;
      dibujarEncabezado();
    }

    let x = inicioX;
    columnas.forEach((col) => {
      doc.text(String(registro[col.key]), x, y, {
        width: col.ancho,
        lineBreak: false,
        ellipsis: true,
      });
      x += col.ancho;
    });

    y += altoFila;
  });

  doc.y = y + 6;
}