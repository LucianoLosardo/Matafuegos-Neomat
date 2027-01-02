import { useState } from "react";
import { crearUsuario } from "../service/api.js";
import "./UsuarioForm.css";

const DATOS_INICIALES = {
  nombre: "",
  email: "",
  password: "",
  rol: "operador",
};

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(datos) {
  const errores = {};
  if (datos.nombre.trim().length < 2) {
    errores.nombre = "Ingresá un nombre válido (mínimo 2 caracteres).";
  }
  if (!EMAIL_VALIDO.test(datos.email.trim())) {
    errores.email = "Ingresá un email válido.";
  }
  if (datos.password.length < 6) {
    errores.password = "La contraseña debe tener al menos 6 caracteres.";
  }
  if (!["admin", "operador"].includes(datos.rol)) {
    errores.rol = "Seleccioná un rol válido.";
  }
  return errores;
}

function UsuarioForm({ onUsuarioCreado }) {
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [errores, setErrores] = useState({});
  // "inicial" | "enviando" | "exito" | "error"
  const [estado, setEstado] = useState("inicial");
  const [mensajeError, setMensajeError] = useState("");

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setDatos((actual) => ({ ...actual, [name]: value }));
    if (errores[name]) {
      setErrores((actual) => ({ ...actual, [name]: undefined }));
    }
    if (estado === "exito" || estado === "error") {
      setEstado("inicial");
    }
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();

    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setEstado("enviando");
    setMensajeError("");
    try {
      const nuevoUsuario = await crearUsuario({
        nombre: datos.nombre.trim(),
        email: datos.email.trim(),
        password: datos.password,
        rol: datos.rol,
      });

      setEstado("exito");
      setDatos(DATOS_INICIALES);
      if (onUsuarioCreado) onUsuarioCreado(nuevoUsuario);
    } catch (err) {
      setMensajeError(
        err.message || "No se pudo crear el usuario. Probá de nuevo."
      );
      setEstado("error");
    }
  }

  return (
    <form className="form" onSubmit={manejarEnvio} noValidate>
      <div className="form__campo">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          placeholder="Ej: Juan Pérez"
          autoComplete="name"
          value={datos.nombre}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.nombre)}
        />
        {errores.nombre && <span className="form__error">{errores.nombre}</span>}
      </div>

      <div className="form__campo">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="juan@neomat.com"
          autoComplete="email"
          value={datos.email}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.email)}
        />
        {errores.email && <span className="form__error">{errores.email}</span>}
      </div>

      <div className="form__campo">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          autoComplete="new-password"
          value={datos.password}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.password)}
        />
        {errores.password && (
          <span className="form__error">{errores.password}</span>
        )}
      </div>

      <div className="form__campo">
        <label htmlFor="rol">Rol</label>
        <select
          id="rol"
          name="rol"
          value={datos.rol}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.rol)}
        >
          <option value="operador">Operador</option>
          <option value="admin">Administrador</option>
        </select>
        {errores.rol && <span className="form__error">{errores.rol}</span>}
      </div>

      <button
        className="boton boton--principal boton--grande"
        type="submit"
        disabled={estado === "enviando"}
      >
        {estado === "enviando" ? "Creando..." : "Crear usuario"}
      </button>

      {estado === "exito" && (
        <p className="form__mensaje form__mensaje--exito" role="status">
          Usuario creado correctamente.
        </p>
      )}
      {estado === "error" && (
        <p className="form__mensaje form__mensaje--error" role="alert">
          {mensajeError}
        </p>
      )}
    </form>
  );
}

export default UsuarioForm;