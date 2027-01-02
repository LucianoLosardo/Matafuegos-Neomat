import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { obtenerClientes, eliminarCliente } from "../service/api.js";
import Lista from "../components/Lista.jsx";
import ClienteForm from "../components/ClienteForm.jsx";
import "./Usuarios.css"; 

function Clientes() {
  const { usuario } = useAuth();
  const esAdmin = usuario?.rol === "admin";

  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [clienteEditando, setClienteEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function cargarClientes() {
    setCargando(true);
    setError("");
    try {
      const data = await obtenerClientes();
      setClientes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "No se pudo cargar la lista de clientes.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarClientes();
  }, []);

  async function manejarEliminar(cliente) {
    const confirmar = window.confirm(
      `¿Eliminar al cliente "${cliente.razon_social}"?`
    );
    if (!confirmar) return;

    try {
      await eliminarCliente(cliente.id);
      if (clienteEditando?.id === cliente.id) setClienteEditando(null);
      cargarClientes();
    } catch (err) {
      setError(err.message || "No se pudo eliminar el cliente.");
    }
  }

  function manejarGuardado() {
    setClienteEditando(null);
    cargarClientes();
  }

  const clientesFiltrados = clientes.filter((c) => {
    const termino = busqueda.toLowerCase().trim();
    if (!termino) return true;
    return (
      (c.razon_social || "").toLowerCase().includes(termino) ||
      (c.telefono || "").toLowerCase().includes(termino) ||
      (c.email || "").toLowerCase().includes(termino)
    );
  });

  const columnas = [
    { key: "razon_social", label: "Nombre" },
    { key: "telefono", label: "Teléfono" },
    { key: "direccion", label: "Dirección" },
    {
      key: "acciones",
      label: "Acciones",
      render: (item) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            className="badge badge--pendiente"
            style={{ border: "none", cursor: "pointer" }}
            onClick={() => setClienteEditando(item)}
          >
            Editar
          </button>
          {esAdmin && (
            <button
              type="button"
              className="badge badge--error"
              style={{ border: "none", cursor: "pointer" }}
              onClick={() => manejarEliminar(item)}
            >
              Eliminar
            </button>
          )}
        </div>
      ),
    },
  ];

  const mostrarFormulario = esAdmin || Boolean(clienteEditando);

  return (
    <section className="usuarios">
      <div className="usuarios__header">
        <h1>Clientes</h1>
        <p>
          {esAdmin
            ? "Administrá los clientes registrados y sus datos de contacto."
            : "Consultá clientes y actualizá sus datos de contacto."}
        </p>
      </div>

      <div style={{ marginBottom: "16px", maxWidth: "360px" }}>
        <input
          type="search"
          placeholder="Buscar por nombre, teléfono o email..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            border: "1px solid var(--border-color)",
            borderRadius: "8px",
            backgroundColor: "var(--bg-card)",
            color: "var(--text-primary)",
          }}
        />
      </div>

      <div
        className="usuarios__grid"
        style={mostrarFormulario ? undefined : { gridTemplateColumns: "1fr" }}
      >
        <div className="usuarios__lista">
          {cargando ? (
            <p className="usuarios__estado">Cargando clientes...</p>
          ) : error ? (
            <p className="form__mensaje form__mensaje--error">{error}</p>
          ) : (
            <Lista
              titulo={`Clientes (${clientesFiltrados.length})`}
              columnas={columnas}
              items={clientesFiltrados}
              emptyMessage="No se encontraron clientes."
            />
          )}
        </div>

        {mostrarFormulario && (
          <aside className="usuarios__form-card">
            <h2>
              {clienteEditando
                ? `Editar: ${clienteEditando.razon_social}`
                : "Nuevo cliente"}
            </h2>
            <ClienteForm
              clienteEditando={clienteEditando}
              esAdmin={esAdmin}
              onGuardado={manejarGuardado}
              onCancelar={() => setClienteEditando(null)}
            />
          </aside>
        )}
      </div>
    </section>
  );
}

export default Clientes;