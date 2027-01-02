import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { obtenerUsuarios } from "../service/api.js";
import Lista from "../components/Lista.jsx";
import UsuarioForm from "../components/UsuarioForm.jsx";
import "./Usuarios.css";

const COLUMNAS_USUARIOS = [
  { key: "id", label: "ID" },
  { key: "nombre", label: "Nombre" },
  { key: "email", label: "Email" },
  {
    key: "rol",
    label: "Rol",
    render: (item) => (
      <span
        className={`badge ${
          item.rol === "admin" ? "badge--activo" : "badge--pendiente"
        }`}
      >
        {item.rol}
      </span>
    ),
  },
];

function Usuarios() {
  const { usuario } = useAuth();
  const esAdmin = usuario?.rol === "admin";

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function cargarUsuarios() {
    setCargando(true);
    setError("");
    try {
      const data = await obtenerUsuarios();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "No se pudo cargar la lista de usuarios.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    if (esAdmin) {
      cargarUsuarios();
    } else {
      setCargando(false);
    }
  }, [esAdmin]);

  if (!esAdmin) {
    return (
      <section className="usuarios">
        <div className="usuarios__restringido">
          <h1>Acceso restringido</h1>
          <p>
            Solo los usuarios con permisos de administrador pueden gestionar
            cuentas.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="usuarios">
      <div className="usuarios__header">
        <h1>Usuarios</h1>
        <p>Administrá los accesos al sistema Neomat.</p>
      </div>

      <div className="usuarios__grid">
        <div className="usuarios__lista">
          {cargando ? (
            <p className="usuarios__estado">Cargando usuarios...</p>
          ) : error ? (
            <p className="form__mensaje form__mensaje--error">{error}</p>
          ) : (
            <Lista
              titulo="Usuarios registrados"
              columnas={COLUMNAS_USUARIOS}
              items={usuarios}
              emptyMessage="No hay usuarios registrados."
            />
          )}
        </div>

        <aside className="usuarios__form-card">
          <h2>Nuevo usuario</h2>
          <UsuarioForm onUsuarioCreado={cargarUsuarios} />
        </aside>
      </div>
    </section>
  );
}

export default Usuarios;