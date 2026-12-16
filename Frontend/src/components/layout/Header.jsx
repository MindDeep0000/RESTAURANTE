import { NavLink, useNavigate,useLocation } from "react-router";
import { FaUserAlt } from "react-icons/fa";
import { MdOutlineExitToApp } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { CiLogin } from "react-icons/ci";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

import logo from "../../assets/../../public/images/logo.png";
import { useAuthStore, useUIStore } from "../../store/UseAuthStore";
import { PerfilDrawer } from "../Perfil/Profile";



const MAX_INTENTOS = 3;

function crearCaptcha() {
  const num1 = Math.floor(Math.random() * 9) + 1; // 1 a 9
  const num2 = Math.floor(Math.random() * 9) + 1; // 1 a 9
  return { num1, num2, respuesta: num1 + num2 };
}

const Header = () => {
  const navigate = useNavigate();

  const {
    visible,
    setVisibility,
    validateData,
    setValidateData,
    countCreate,
    setCountCreate,
    estPassword,
    setEstPasswd,
  } = useUIStore();

  // Usuario autenticado (viene del backend y vive en Zustand)
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  // ESTE es el rol que decide qué se muestra en el Header
  const rol = user?.rol;

  // Inputs del login
  const [usuarioInput, setUsuarioInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  // Rol elegido en el <select>: solo se ENVÍA al backend, no controla la interfaz
  const [selectedRole, setSelectedRole] = useState("");

  // Intentos / bloqueo
  const [intentos, setIntentos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [errorLogin, setErrorLogin] = useState("");
  const timerRef = useRef(null);

  const [captcha, setCaptcha] = useState(crearCaptcha);
  const [valorIngresado, setValorIngresado] = useState("");
  const [estadoValidacion, setEstadoValidacion] = useState(null);
  const [error, setError] = useState("");

  const [datosRegistro, setDatosRegistro] = useState({
    nombres: "",
    apellidos: "",
    correo: "",
    fechanac: "",
    telefono: "",
  });
  const [errorRegistro, setErrorRegistro] = useState("");

  const handleRegistroChange = (e) => {
    setDatosRegistro({ ...datosRegistro, [e.target.id]: e.target.value });
    setErrorRegistro(""); // al escribir, desaparece el mensaje
  };

  const continuarRegistro = () => {
    const hayVacios = Object.values(datosRegistro).some(
      (valor) => valor.trim() === ""
    );

    if (hayVacios) {
      setErrorRegistro("Por favor, completa todos los campos");
      return;
    }

    setErrorRegistro("");
    setCountCreate(true);
  };

  const [datosCuenta, setDatosCuenta] = useState({
    nickname: "",
    password: "",
    confirmar: "",
  });
  const [errorCuenta, setErrorCuenta] = useState("");
  const [guardando, setGuardando] = useState(false);

  const handleCuentaChange = (e) => {
    const { name, value } = e.target;
    setDatosCuenta({ ...datosCuenta, [name]: value });
    if (name === "password") setPasswordInput(value); // mantiene el indicador de fortaleza
    setErrorCuenta("");
  };

  const vaciarDatosRegistro = () =>{
    datosRegistro.nombres="";
    datosRegistro.apellidos="";
    datosRegistro.correo="";
    datosRegistro.fechanac="";
    datosRegistro.telefono="";
    datosCuenta.nickname="";
    datosCuenta.password="";
    datosCuenta.confirmar="";
  }

  const regenerarCaptcha = () => {
    setCaptcha(crearCaptcha());
    setValorIngresado("");
    setError("");
  };

  const verificarCaptcha = (e) => {
    e?.preventDefault();
    const limpio = valorIngresado.trim();

    if (limpio === "") {
      setEstadoValidacion("invalido");
      setError("Ingresa el resultado de la suma.");
      onValidar?.(false);
      return false;
    }

    const esCorrecto = Number(limpio) === captcha.respuesta;

    if (!esCorrecto) {
      setEstadoValidacion("invalido");
      setError("Suma incorrecta, intenta de nuevo.");
      setCaptcha(crearCaptcha());
      setValorIngresado("");
      //onValidar?.(false);
      return false;
    }

    setEstadoValidacion("valido");
    setError("");
    //onValidar?.(true);
    return true;
  };

  const [perfilAbierto, setPerfilAbierto] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    validarContrasenia();
  }, [passwordInput]);

  const confirmarAcceso = (rolBackend) => {
    setVisibility(false);
    setValidateData(false);
    setCountCreate(false);

    navigate(rolBackend === "admin" ? "/dashboard" : "/home");
  };

  const buscarUsuario = async () => {
    try {
      const resp = await axios.post("https://restaurante-nwzo.onrender.com/usuarios/buscar", {
        nickname: usuarioInput,
        rol: selectedRole,
        contrasena: passwordInput,
      });
      return resp.data;
    } catch (error) {
      console.error("Error al buscar usuario:", error);
      console.error("Respuesta del backend:", error.response?.data);
      return { encontrado: false };
    }
  };

  const registrarAcceso = async (id_usuario, evento) => {
  try {
    await axios.post("https://restaurante-nwzo.onrender.com/accesos", { id_usuario, evento });
  } catch (error) {
    console.error("Error al registrar acceso:", error.response?.data ?? error);
  }
};


  const registrarNuevoUsuario = async () => {

    const { nickname, password, confirmar } = datosCuenta;

    if (!nickname.trim() || !password || !confirmar) {
      setErrorCuenta("Por favor, completa todos los campos");
      return;
    }
    if (password !== confirmar) {
      setErrorCuenta("Las contraseñas no coinciden");
      return;
    }

    setGuardando(true);

    try {
      await axios.post("https://restaurante-nwzo.onrender.com/usuarios/clientes", {
        nombre: datosRegistro.nombres,
        paterno: datosRegistro.apellidos.trim().split(/\s+/)[0] ?? "",
        materno: datosRegistro.apellidos.trim().split(/\s+/)[1] ?? "",
        fnacimiento: datosRegistro.fechanac,
        telefono: datosRegistro.telefono,
        correo: datosRegistro.correo,
        nickname: datosCuenta.nickname,
        contrasena: datosCuenta.password,
        es_principal: 0
      });
    } catch (error) {
      console.log('error al registrar usuario', error.response?.data)
    }
  };

  const manejarIntentos = (respuesta) => {
    if (respuesta?.encontrado) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIntentos(0);
      setBloqueado(false);
      setErrorLogin("");

      // Ajusta esto a lo que devuelva tu backend:
      // { encontrado: true, usuario: { nickname, rol, ... } }
      const usuario = respuesta.usuario ?? respuesta;
      const rolBackend = usuario.rol ?? selectedRole;

      login({ ...usuario, rol: rolBackend }); // aquí cambia el rol
      registrarAcceso(usuario.id_usuario, "login"); // <-- nueva línea
      setPasswordInput("");
      confirmarAcceso(rolBackend);
      return;
    }

    const nuevosIntentos = intentos + 1;
    setIntentos(nuevosIntentos);

    if (nuevosIntentos >= MAX_INTENTOS) {
      setBloqueado(true);
      setErrorLogin("Demasiados intentos. Espera 10 segundos.");

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setBloqueado(false);
        setIntentos(0);
        setErrorLogin("");
      }, 10000);
    } else {
      setErrorLogin("Credenciales incorrectas, inténtalo de nuevo");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (bloqueado) return;

    if (!selectedRole) {
      setErrorLogin("Selecciona un rol");
      return;
    }

    const respuesta = await buscarUsuario();
    manejarIntentos(respuesta);
  };

  const handleLogout = async () => {
    if (user) await registrarAcceso(user.id_usuario, "logout"); // antes de logout()
    logout(); // user = null -> rol = undefined
    setSelectedRole("");
    setUsuarioInput("");
    setPasswordInput("");
    setPerfilAbierto(false);
    window.location.href='/home'
  };

  function validarContrasenia() {
    const password = passwordInput;
    let puntos = 0;

    if (password.length >= 8) puntos++;
    if (password.length >= 12) puntos++;
    if (/[a-z]/.test(password)) puntos++;
    if (/[A-Z]/.test(password)) puntos++;
    if (/[0-9]/.test(password)) puntos++;
    if (/[^A-Za-z0-9]/.test(password)) puntos++;

    if (!password) {
      setEstPasswd("");
    } else if (password.length < 8 || puntos <= 2) {
      setEstPasswd("Debil");
    } else if (puntos <= 4) {
      setEstPasswd("intermedio");
    } else {
      setEstPasswd("Fuerte");
    }
  }
  const { pathname } = useLocation();
  const isAccionesActive =
    pathname.startsWith("/pedidos") || pathname.startsWith("/compras");

  const navLinkClass = ({ isActive }) =>
    `inline-block mx-4 text-lg ${
      isActive
        ? "text-amber-500 border-b border-amber-500"
        : "text-white hover:text-amber-500 transition-colors duration-300 font-sans font-thin"
    }`;
  const subLinkClass = ({ isActive }) =>
    `text-white hover:border-b-2 hover:border-amber-500 hover:text-amber-500 transition-colors duration-300 ${
      isActive ? "border-b-2 border-amber-500 text-amber-500" : ""
    }`;

  return (
    <header className="fixed top-0 left-0 flex items-center w-full px-[4%] py-2 bg-black z-30">
      <div className="flex items-center">
        <img src={logo} alt="logo" width={75} height={75} />
      </div>

      <nav className="flex flex-1 flex-row justify-center gap-4">
        {/* Pestañas públicas / no admin */}
        {rol !== "admin" && (
          <>
            <div>
              <NavLink to="/home" className={navLinkClass}>
                Home
              </NavLink>
            </div>
            <div className="relative group">
              <NavLink to="/servicios" className={navLinkClass}>
                Servicios especiales
              </NavLink>
            </div>
          </>
        )}

        {/* Acciones solo para cliente */}
        {rol === "cliente" && (
          <div className="relative group">
            <NavLink 
            to="/" 
            end
            className={({ isActive }) =>
              `${navLinkClass({ isActive: isActive || isAccionesActive })} ${
                isAccionesActive ? "active" : ""
              }`
            }>
              Acciones
            </NavLink>
            <div className="translate-y-7 text-black flex justify-between bg-black/70 rounded-3xl absolute shadow-2xl invisible opacity-0 group-hover:visible group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out delay-300">
              <div className="p-4">
                <ul>
                  <li className="font-sans font-thin text-xl py-2">
                    <NavLink
                      to="/pedidos"
                      className={subLinkClass}
                    >
                      Pedidos
                    </NavLink>
                  </li>
                  <li className="font-sans font-thin text-xl py-2">
                    <NavLink
                      to="/compras"
                      className={subLinkClass}
                    >
                      Compras
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {rol !== "admin" && (
          <div>
            <NavLink to="/contactanos" className={navLinkClass}>
              Contáctanos
            </NavLink>
          </div>
        )}

        {/* Pestañas exclusivas para admin */}
        {rol === "admin" && (
          <>
            <div>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            </div>
            <div>
              <NavLink to="/usuarios" className={navLinkClass}>
                Personal
              </NavLink>
            </div>
            <div>
              <NavLink to="/ventas" className={navLinkClass}>
                Ventas
              </NavLink>
            </div>
            <div>
              <NavLink to="/reservas" className={navLinkClass}>
                Reservas
              </NavLink>
            </div>
            <div>
              <NavLink to="/productos" className={navLinkClass}>
                Productos
              </NavLink>
            </div>
          </>
        )}
      </nav>

      <div className="md:flex items-center gap-4">
        {/* Perfil / login (solo cuando NO es admin) */}
        {(!rol || rol === "cliente" || rol === "admin") && (
          <div>
            
            <div className="flex flex-row gap-6">
              {user && rol === "cliente" && (
                <>
              <button
                type="button"
                onClick={() => setPerfilAbierto(true)}
                aria-label="Abrir perfil de usuario"
                className="group bg-amber-500 rounded hover:bg-amber-600 flex items-center gap-2 px-4 py-2 rounded-s-sm transition-all duration-150"
              >
                <FaUserAlt className="text-black" />
              </button>

              
                <PerfilDrawer
                  abierto={perfilAbierto}
                  onClose={() => setPerfilAbierto(false)}
                  user={user}
                />
                </>
              )}

              {/* Cliente logueado: botón de salir. Sin sesión: botón de login */}
              {(rol==="admin" || rol==="cliente") ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Cerrar sesión"
                  className="group bg-amber-500 flex items-center gap-2 px-4 py-2 rounded-s-sm transition-all duration-150"
                >
                  Cerrar Sesion
                </button>
              ) : (
                <button
                  type="button"
                  onClick={setVisibility}
                  aria-label="Iniciar sesión"
                  className="group bg-amber-500 flex items-center gap-2 px-4 py-2 rounded-s-sm transition-all duration-150 "
                >
                  Iniciar Sesion
                </button>
              )}
            </div>

            {visible && (
              <div className="fixed bg-amber-500 inset-0 flex justify-center items-center z-40">
                <button
                  type="button"
                  onClick={()=>{setVisibility(); vaciarDatosRegistro();}}
                  className="absolute my-6 mx-6 left-0 top-0"
                >
                  <IoCloseSharp className="size-6" />
                </button>

                {/* Registro: datos personales */}
                {validateData && !countCreate && (
                  <div className="shadow shadow-black w-2/5 h-11/12 px-1 bg-white rounded-3xl ">
                    
                    <form
                      onSubmit={(e) => e.preventDefault()}
                      className="h-full flex justify-center items-center flex-col space-y-6"
                    >
                      <h3 className="mi-letra-carta text-center text-4xl flex justify-center items-center">
                        Registro nuevo usuario
                      </h3>
                      <label htmlFor="nombres">Nombre(S)</label>
                      <input
                        id="nombres"
                        type="text"
                        value={datosRegistro.nombres}
                        onChange={handleRegistroChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />
                      <label htmlFor="apellidos">Apellidos</label>
                      <input
                        id="apellidos"
                        type="text"
                        value={datosRegistro.apellidos}
                        onChange={handleRegistroChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />
                      <label htmlFor="correo">Correo electrónico</label>
                      <input
                        id="correo"
                        type="email"
                        value={datosRegistro.correo}
                        onChange={handleRegistroChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />
                      <label htmlFor="fechanac">Fecha de Nacimiento YYYY-MM-DD</label>
                      <input
                        id="fechanac"
                        type="text"
                        value={datosRegistro.fechanac}
                        onChange={handleRegistroChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />
                      <label htmlFor="telefono">Teléfono</label>
                      <input
                        id="telefono"
                        type="number"
                        value={datosRegistro.telefono}
                        onChange={handleRegistroChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      {errorRegistro && (
                        <p className="text-red-600 text-sm text-center">{errorRegistro}</p>
                      )}

                      <button
                        type="button"
                        onClick={continuarRegistro}
                        className="bg-black p-1 w-4/6 text-white text-2xl rounded-3xl"
                      >
                        Continuar
                      </button>
                      <button
                        type="button"
                        onClick={setValidateData}
                        className="text-[15px] text-black mb-2"
                      >
                        ¿Ya tienes creada una cuenta?
                      </button>
                      <button
                        type="button"
                        onClick={()=>{setValidateData(); vaciarDatosRegistro()}}
                        className="text-[12px] text-red-700 mb-2 border-b border-red-700"
                      >
                        Salir
                      </button>
                    </form>
                  </div>
                )}

                {/* Registro: usuario y contraseña */}
                {countCreate && (
                  <div className="shadow shadow-black w-2/5 h-11/12 px-6 py-14 bg-white rounded-3xl">
                    <h3 className="mi-letra-carta text-center text-6xl">
                      Crear usuario
                    </h3>
                    <form
                      onSubmit={(e) => e.preventDefault()}
                      className="h-full flex justify-center items-center flex-col space-y-4"
                    >
                      <label htmlFor="nuevo-usuario">Crear usuario</label>
                      <input
                        id="nuevo-usuario"
                        name="nickname"
                        type="text"
                        value={datosCuenta.nickname}
                        onChange={handleCuentaChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      <label htmlFor="nueva-password">
                        {`Crear contraseña${estPassword ? ` (contraseña ${estPassword})` : ""}`}
                      </label>
                      <input
                        id="nueva-password"
                        name="password"
                        type="password"
                        value={datosCuenta.password}
                        onChange={handleCuentaChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      <label htmlFor="confirmar-password">
                        Confirmar contraseña
                      </label>
                      <input
                        id="confirmar-password"
                        name="confirmar"
                        type="password"
                        value={datosCuenta.confirmar}
                        onChange={handleCuentaChange}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      {errorCuenta && (
                        <p className="text-red-600 text-sm text-center">{errorCuenta}</p>
                      )}

                      <div className="flex flex-col justify-center items-center w-full space-y-5">
                        <button
                          type="button"
                          onClick={()=>{registrarNuevoUsuario(); setVisibility(false); vaciarDatosRegistro();}}
                          // disabled={guardando}
                          className="bg-black w-4/6 text-white text-2xl rounded-3xl flex justify-center items-center p-2 disabled:opacity-60"
                        >
                          {guardando ? "creando..." : "crear nueva cuenta"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCountCreate(false)}
                          className="bg-amber-500 w-4/6 text-white text-2xl rounded-3xl flex justify-center items-center p-2"
                        >
                          cancelar
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Inicio de sesión */}
                {!validateData && !countCreate && (
                  <div className="shadow shadow-black w-2/5 h-11/12 px-6 py-14 bg-white rounded-3xl">
                    <h3 className="mi-letra-carta text-center text-6xl">
                      Inicio de sesion
                    </h3>
                    <form
                      onSubmit={handleSubmit}
                      className="h-full flex justify-center items-center flex-col space-y-4"
                    >
                      <label htmlFor="login-usuario">Nombre de usuario</label>
                      <input
                        id="login-usuario"
                        type="text"
                        value={usuarioInput}
                        onChange={(e) => setUsuarioInput(e.target.value)}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      <label htmlFor="login-password">
                        {`Contraseña ${estPassword}`}
                      </label>
                      <input
                        id="login-password"
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="border-b border-black/60 focus:outline-none w-4/6 text-center"
                      />

                      <label htmlFor="login-captcha" className="block">
                        CODIGO CAPTCHA: ¿Cuánto es {captcha.num1} + {captcha.num2}?
                      </label>

                      <div className="flex items-center gap-2 mt-1">
                        <input
                          id="login-captcha"
                          type="text"
                          inputMode="numeric"
                          value={valorIngresado}
                          onChange={(e) => setValorIngresado(e.target.value)}
                          className="border border-black/60 focus:outline-none w-12 text-center"
                        />

                        <button
                          type="button"
                          onClick={regenerarCaptcha}
                          className="text-xs underline"
                        >
                          Cambiar
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={verificarCaptcha}
                          className="px-3 py-1 text-sm bg-black text-white rounded"
                        >
                          Validar
                        </button>

                        {estadoValidacion === "valido" && (
                          <span className="text-xs text-green-600 font-medium">
                            Captcha válido
                          </span>
                        )}

                        {estadoValidacion === "invalido" && (
                          <span className="text-xs text-red-600 font-medium">
                            Captcha no válido
                          </span>
                        )}
                    </div>

                      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

                      <label htmlFor="rol">Rol</label>
                      <select
                        name="roles"
                        id="rol"
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="border-none focus:outline-none focus:ring-0 bg-transparent"
                      >
                        <option value="">-- Selecciona un rol --</option>
                        <option value="admin">Administrador de Sistema</option>
                        <option value="cliente">Cliente</option>
                      </select>

                      {errorLogin && (
                        <p className="bg-red-300 text-white px-3 py-1 rounded">
                          {errorLogin}
                        </p>
                      )}

                      <div className="flex flex-col justify-center items-center w-full space-y-5 mt-12">
                        <button
                          type="submit"
                          disabled={bloqueado}
                          className="bg-black w-4/6 text-white text-2xl rounded-3xl flex justify-center items-center p-2"
                        >
                          {bloqueado ? "Bloqueado" : "Iniciar Sesion"}
                        </button>
                        <button
                          type="button"
                          onClick={setValidateData}
                          className="bg-amber-500 w-4/6 text-white text-2xl rounded-3xl flex justify-center items-center p-2"
                        >
                          Registrarse
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        </div>

      {bloqueado && (
        <div className="fixed inset-0 w-screen h-screen bg-transparent z-50 flex items-center justify-center" />
      )}
    </header>
  );
};

export default Header;