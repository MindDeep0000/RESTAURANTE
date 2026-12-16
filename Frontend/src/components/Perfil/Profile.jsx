import { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { useAuthStore } from "../../store/UseAuthStore";

export const PerfilDrawer = ({ abierto, onClose, user }) => {
  if (!abierto) return null;

  const fotoPerfil =
    user?.avatar ||
    user?.foto ||
    "https://ui-avatars.com/api/?name=" +
      encodeURIComponent(user?.name || "Usuario") +
      "&background=f59e0b&color=000";

  const nombreUsuario = user?.nickname || user?.usuario || "juan_perez";
  const nombreReal = user?.nombre || user?.nombre || "Juan Pérez";
  const correoElectronico = user?.email || user?.correo || "juan.perez@correo.com";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[1px]">
      {/* Área clicable a la izquierda para cerrar el modal */}
      <div className="flex-1" onClick={onClose} />

      {/* Panel lateral derecho (~30% del ancho en pantallas grandes) */}
      <aside
        aria-label="Datos de usuario"
        className="w-full sm:w-96 lg:w-[30vw] min-w-72.5` h-full bg-zinc-950 text-white border-l border-zinc-800 shadow-2xl p-6 flex flex-col justify-between"
      >
        <div>
          {/* Encabezado del drawer */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <h2 className="text-lg font-semibold text-amber-400">
              Perfil de Usuario
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar panel de perfil"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <IoCloseSharp className="size-5" />
            </button>
          </div>

          {/* Foto de perfil y nombre principal */}
          <div className="flex flex-col items-center text-center py-6 border-b border-zinc-800/80">
            <img
              src={fotoPerfil}
              alt={`Foto de perfil de ${nombreReal}`}
              className="w-24 h-24 rounded-full object-cover border-2 border-amber-500 shadow-md mb-3"
            />
            <p className="text-lg font-bold text-white">{nombreReal}</p>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 mt-1 capitalize">
              {user?.role || "invitado"}
            </span>
          </div>

          {/* Campos solicitados */}
          <div className="mt-6 space-y-4 text-sm">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
              <span className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                Nombre de usuario
              </span>
              <p className="font-medium text-zinc-100">@{nombreUsuario}</p>
            </div>

            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
              <span className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                Nombre real
              </span>
              <p className="font-medium text-zinc-100">{nombreReal}</p>
            </div>

            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
              <span className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                Correo electrónico
              </span>
              <p className="font-medium text-zinc-100 break-all">
                {correoElectronico}
              </p>
            </div>
          </div>
        </div>

        {/* Pie del panel */}
        <div className="pt-4 border-t border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm transition-colors"
          >
            Cerrar
          </button>
        </div>
      </aside>
    </div>
  );
};