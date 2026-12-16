import { useState, useEffect } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa";

const API = "https://restaurante-nwzo.onrender.com";

const PRODUCTO_VACIO = {
  nombre: "",
  descripcion: "",
  precio: "",
  categoria: "",
  id_categoria: "",
  // cantidad_insumos: "",
  disponible: true,
  url_imagen: "",
};

/* ------------------------------------------------------------------ */
/* Modal para editar y agregar (el mismo formulario para los dos casos) */
/* ------------------------------------------------------------------ */
const ProductoModal = ({ producto, categorias, onClose, onGuardado }) => {
  const esEdicion = Boolean(producto); // null = agregar, objeto = editar

  const [form, setForm] = useState(
    esEdicion
      ? {
          nombre: producto.nombre ?? "",
          descripcion: producto.descripcion ?? "",
          precio: producto.precio ?? "",
          categoria: producto.categoria ?? "",
          id_categoria:
            producto.id_categoria ??
            categorias.find((c) => c.categoria === producto.categoria)?.id_categoria ??
            "",
          disponible: Boolean(Number(producto.disponible)),
          url_imagen: producto.url_imagen ?? "",
        }
      : PRODUCTO_VACIO
  );
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [imagenFalla, setImagenFalla] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setError("");
    if (name === "url_imagen") setImagenFalla(false);
  };

  const handleCategoriaChange = (e) => {
    const id = e.target.value;
    const encontrada = categorias.find((c) => String(c.id_categoria) === id);
    setForm((prev) => ({
      ...prev,
      categoria: encontrada ? encontrada.categoria : "",
      id_categoria: encontrada ? encontrada.id_categoria : "",
    }));
    setError("");
  };

  const validar = () => {
    if (!form.nombre.trim()) return "El nombre es obligatorio";

    const precio = Number(form.precio);
    if (form.precio === "" || Number.isNaN(precio) || precio < 0) {
      return "Ingresa un precio válido (0 o más)";
    }

    if (form.id_categoria === "") return "Selecciona una categoría";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const mensaje = validar();
    if (mensaje) {
      setError(mensaje);
      return;
    }

    // Ajusta los nombres de los campos a los que espera tu backend
    const datos = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      categoria: form.categoria.trim(),
      id_categoria: form.id_categoria,
      // cantidad_insumos:
      //   form.cantidad_insumos === "" ? null : Number(form.cantidad_insumos),
      disponible: form.disponible ? 1 : 0,
      url_imagen: form.url_imagen.trim(),
    };

    try {
      setGuardando(true);
      if (esEdicion) {
        await axios.put(`${API}/productos/${producto.id_producto}`, datos);
      } else {
        await axios.post(`${API}/productos`, datos);
      }
      await onGuardado(); // recarga la lista
      onClose();
    } catch (err) {
      console.error("Error al guardar el producto:", err.response?.data);
      setError(
        err.response?.data?.mensaje ||
          "No se pudo guardar el producto, inténtalo de nuevo"
      );
    } finally {
      setGuardando(false);
    }
  };

  const inputClase =
    "w-full rounded-lg border border-gray-300 px-3 py-2 font-sans text-sm focus:border-amber-500 focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={() => !guardando && onClose()}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-producto"
      >
        <h2
          id="titulo-modal-producto"
          className="mb-4 text-center font-sans text-2xl font-bold text-gray-900"
        >
          {esEdicion ? "Editar producto" : "Agregar producto"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Imagen: se envía la URL */}
          <div>
            <label htmlFor="url_imagen" className="mb-1 block font-sans text-sm font-medium">
              URL de la imagen
            </label>
            <input
              id="url_imagen"
              name="url_imagen"
              type="text"
              value={form.url_imagen}
              onChange={handleChange}
              placeholder="https://... o /images/producto.png"
              className={inputClase}
            />
            <div className="mt-2 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl bg-gray-100">
              {form.url_imagen.trim() && !imagenFalla ? (
                <img
                  src={form.url_imagen.trim()}
                  alt="Vista previa"
                  onError={() => setImagenFalla(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-sans text-sm text-gray-400">
                  {imagenFalla ? "No se pudo cargar la imagen" : "Sin imagen"}
                </span>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="nombre" className="mb-1 block font-sans text-sm font-medium">
              Nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={form.nombre}
              onChange={handleChange}
              className={inputClase}
            />
          </div>

          <div>
            <label htmlFor="descripcion" className="mb-1 block font-sans text-sm font-medium">
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              value={form.descripcion}
              onChange={handleChange}
              className={inputClase}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="precio" className="mb-1 block font-sans text-sm font-medium">
                Precio (Bs)
              </label>
              <input
                id="precio"
                name="precio"
                type="number"
                min="0"
                step="0.01"
                value={form.precio}
                onChange={handleChange}
                className={inputClase}
              />
            </div>
          </div>

          <div>
          <label htmlFor="categoria" className="mb-1 block font-sans text-sm font-medium">
            Categoría
          </label>
          <select
            id="categoria"
            name="categoria"
            value={form.id_categoria}
            onChange={handleCategoriaChange}
            className={inputClase}
          >
            <option value="">Selecciona una categoría</option>
            {categorias.map((c) => (
              <option key={c.id_categoria} value={c.id_categoria}>
                {c.categoria}
              </option>
            ))}
          </select>
        </div>

          <label className="flex items-center gap-2 font-sans text-sm font-medium">
            <input
              name="disponible"
              type="checkbox"
              checked={form.disponible}
              onChange={handleChange}
              className="h-4 w-4 accent-amber-500"
            />
            Disponible
          </label>

          {error && (
            <p className="text-center font-sans text-sm text-red-600">{error}</p>
          )}

          <div className="flex justify-center gap-4 pt-2">
            <button
              type="submit"
              disabled={guardando}
              className="rounded-xl bg-green-700 px-5 py-2 font-sans text-white transition-colors hover:bg-green-800 disabled:opacity-60"
            >
              {guardando ? "guardando..." : esEdicion ? "guardar cambios" : "agregar"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={guardando}
              className="rounded-xl bg-amber-500 px-5 py-2 font-sans text-white transition-colors hover:bg-amber-600 disabled:opacity-60"
            >
              cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */
const Products = () => {
  

  // false = cerrado | "nuevo" = agregar | objeto producto = editar
  const [modal, setModal] = useState(false);

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const obtenerProductos = async () => {
    try {
      const [respProductos, respCategorias] = await Promise.all([
        axios.get(`${API}/productos`),
        axios.get(`${API}/productos/categorias`),
      ]);

      setProductos(respProductos.data);
      setCategorias(respCategorias.data);
    } catch (error) {
      console.error("Error al obtener productos y categorías:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);


  return (
    <div className="flex justify-center flex-col items-center">
  <div className='w-full h-28 bg-white'></div>
  <div className="mb-8 flex w-full max-w-7xl items-center justify-between">
    <h1 className="text-2xl font-bold text-gray-900">Gestión de Productos</h1>
    <button
      type="button"
      onClick={() => setModal("nuevo")}
      className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 font-medium text-white shadow-md hover:bg-amber-600"
    >
      <FaPlus className="h-4 w-4" /> Agregar Nuevo
    </button>
  </div>

      <div className="flex flex-row flex-wrap gap-5">
        {productos.map((plato, index) => {
          const disponible = Boolean(Number(plato.disponible));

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
              </div>

              {/* Contenido */}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="font-sans text-lg font-semibold leading-tight text-black">
                  {plato.nombre}
                </h3>

                {plato.descripcion && (
                  <p className="line-clamp-2 font-sans text-sm font-light text-gray-600">
                    {plato.descripcion}
                  </p>
                )}

                {/* Etiquetas */}
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-sans text-xs font-semibold text-white shadow ${
                      disponible ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {disponible ? "Disponible" : "No Disponible"}
                  </span>

                  {/* {plato.cantidad_insumos != null && (
                    <span className="rounded-full bg-gray-700 px-3 py-1 font-sans text-xs font-semibold text-white shadow">
                      Insumos: {plato.cantidad_insumos}
                    </span>
                  )} */}

                  {plato.categoria && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 font-sans text-xs font-semibold text-amber-700">
                      {plato.categoria}
                    </span>
                  )}
                </div>

                {/* Precio y botón */}
                <div className="mt-auto flex items-center justify-between pt-3">
                  <p className="font-sans text-xl font-bold text-amber-600">
                    {plato.precio} <span className="text-sm font-normal">Bs</span>
                  </p>

                  <button
                    type="button"
                    aria-label={`Editar ${plato.nombre}`}
                    onClick={() => setModal(plato)}
                    className="rounded-xl bg-amber-400 px-4 py-2 font-sans text-sm font-medium text-black transition-colors duration-200 hover:bg-amber-500"
                  >
                    Editar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: el mismo para agregar y editar */}
      {modal && (
        <ProductoModal
          key={modal === "nuevo" ? "nuevo" : modal.id_producto}
          producto={modal === "nuevo" ? null : modal}
          categorias={categorias}
          onClose={() => setModal(false)}
          onGuardado={obtenerProductos}
        />
      )}
    </div>
  );
};

export default Products;