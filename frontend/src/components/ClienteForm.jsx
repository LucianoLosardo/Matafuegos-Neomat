import { useEffect, useState } from "react";
import { crearCliente, actualizarCliente } from "../service/api.js";
import "./UsuarioForm.css";

const DATOS_INICIALES = {
  razon_social: "",
  cuit: "",
  telefono: "",
  email: "",
  direccion: "",
};

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(datos) {
  const errores = {};
  if (datos.razon_social.trim().length < 2) {
    errores.razon_social = "Ingresá el nombre o razón social.";
  }
  if (datos.telefono.trim().length < 6) {
    errores.telefono = "Ingresá un teléfono de contacto válido.";
  }
  if (datos.email.trim() && !EMAIL_VALIDO.test(datos.email.trim())) {
    errores.email = "El email no tiene un formato válido.";
  }
  return errores;
}

function ClienteForm({ clienteEditando, esAdmin, onGuardado, onCancelar }) {
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("inicial"); // "inicial" | "enviando" | "exito" | "error"
  const [mensajeError, setMensajeError] = useState("");

  const editando = Boolean(clienteEditando);

  useEffect(() => {
    if (clienteEditando) {
      setDatos({
        razon_social: clienteEditando.razon_social || "",
        cuit: clienteEditando.cuit || "",
        telefono: clienteEditando.telefono || "",
        email: clienteEditando.email || "",
        direccion: clienteEditando.direccion || "",
      });
    } else {
      setDatos(DATOS_INICIALES);
    }
    setErrores({});
    setEstado("inicial");
    setMensajeError("");
  }, [clienteEditando]);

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
      if (editando) {
        // Si es operador, mandamos solo los campos de contacto
        const payload = esAdmin
          ? {
              razon_social: datos.razon_social.trim(),
              cuit: datos.cuit.trim(),
              telefono: datos.telefono.trim(),
              email: datos.email.trim(),
              direccion: datos.direccion.trim(),
            }
          : {
              telefono: datos.telefono.trim(),
              email: datos.email.trim(),
              direccion: datos.direccion.trim(),
            };

        await actualizarCliente(clienteEditando.id, payload);
      } else {
        await crearCliente({
          razon_social: datos.razon_social.trim(),
          cuit: datos.cuit.trim(),
          telefono: datos.telefono.trim(),
          email: datos.email.trim(),
          direccion: datos.direccion.trim(),
        });
        setDatos(DATOS_INICIALES);
      }

      setEstado("exito");
      if (onGuardado) onGuardado();
    } catch (err) {
      setMensajeError(err.message || "No se pudo guardar el cliente.");
      setEstado("error");
    }
  }

  return (
    <form className="form" onSubmit={manejarEnvio} noValidate>
      <div className="form__campo">
        <label htmlFor="cli-razon-social">Nombre / Razón social</label>
        <input
          id="cli-razon-social"
          name="razon_social"
          type="text"
          placeholder="Ej: Estudio Pérez SRL"
          value={datos.razon_social}
          onChange={manejarCambio}
          disabled={editando && !esAdmin}
          aria-invalid={Boolean(errores.razon_social)}
        />
        {errores.razon_social && (
          <span className="form__error">{errores.razon_social}</span>
        )}
      </div>

      <div className="form__campo">
        <label htmlFor="cli-cuit">CUIT / DNI (opcional)</label>
        <input
          id="cli-cuit"
          name="cuit"
          type="text"
          placeholder="Ej: 20-12345678-9"
          value={datos.cuit}
          onChange={manejarCambio}
          disabled={editando && !esAdmin}
        />
      </div>

      <div className="form__campo">
        <label htmlFor="cli-telefono">Teléfono</label>
        <input
          id="cli-telefono"
          name="telefono"
          type="text"
          placeholder="Ej: 2281 467775"
          value={datos.telefono}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.telefono)}
        />
        {errores.telefono && (
          <span className="form__error">{errores.telefono}</span>
        )}
      </div>

      <div className="form__campo">
        <label htmlFor="cli-email">Email (opcional)</label>
        <input
          id="cli-email"
          name="email"
          type="email"
          placeholder="cliente@ejemplo.com"
          value={datos.email}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.email)}
        />
        {errores.email && <span className="form__error">{errores.email}</span>}
      </div>

      <div className="form__campo">
        <label htmlFor="cli-direccion">Dirección</label>
        <input
          id="cli-direccion"
          name="direccion"
          type="text"
          placeholder="Ej: San Martín 450, Azul"
          value={datos.direccion}
          onChange={manejarCambio}
        />
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button
          className="boton boton--principal"
          style={{ flex: 1 }}
          type="submit"
          disabled={estado === "enviando"}
        >
          {estado === "enviando"
            ? "Guardando..."
            : editando
              ? "Guardar cambios"
              : "Crear cliente"}
        </button>

        {editando && (
          <button
            type="button"
            className="boton"
            style={{
              backgroundColor: "transparent",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
            }}
            onClick={onCancelar}
          >
            Cancelar
          </button>
        )}
      </div>

      {estado === "exito" && (
        <p className="form__mensaje form__mensaje--exito" role="status">
          {editando
            ? "Cliente actualizado correctamente."
            : "Cliente creado correctamente."}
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

export default ClienteForm;