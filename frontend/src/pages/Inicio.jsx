import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Lista from "../components/Lista.jsx";
import "./Inicio.css";

// Datos temporales hasta conectar los endpoints reales del backend
const VENCIMIENTOS_PROXIMOS = [
  {
    id: 1,
    numero_serie: "87339",
    cliente: "Lamoore Marcela",
    tipo: "ABC",
    capacidad: "1 kg",
    fecha_venc_carga: "2027-01-15",
    estado: "activo",
  },
  {
    id: 2,
    numero_serie: "90412",
    cliente: "Estudio Pérez",
    tipo: "CO2",
    capacidad: "5 kg",
    fecha_venc_carga: "2027-01-10",
    estado: "en_taller",
  },
];

const NOTIFICACIONES_PENDIENTES = [
  {
    id: 10,
    cliente: "Lamoore Marcela",
    telefono_destino: "2281 467775",
    fecha_programada: "2027-01-05",
    estado: "pendiente",
  },
];

const COLUMNAS_VENCIMIENTOS = [
  { key: "numero_serie", label: "N° Serie" },
  { key: "cliente", label: "Cliente" },
  { key: "tipo", label: "Tipo" },
  { key: "capacidad", label: "Capacidad" },
  { key: "fecha_venc_carga", label: "Venc. Carga" },
  {
    key: "estado",
    label: "Estado",
    render: (item) => (
      <span className={`badge badge--${item.estado}`}>
        {item.estado.replace("_", " ")}
      </span>
    ),
  },
];

const COLUMNAS_NOTIFICACIONES = [
  { key: "cliente", label: "Cliente" },
  { key: "telefono_destino", label: "Teléfono" },
  { key: "fecha_programada", label: "Programada" },
  {
    key: "estado",
    label: "Estado",
    render: (item) => (
      <span className={`badge badge--${item.estado}`}>{item.estado}</span>
    ),
  },
];

function Inicio() {
  const { usuario } = useAuth();

  return (
    <div className="inicio">
      <div className="inicio__header">
        <h1>Hola, {usuario?.nombre || usuario?.email || "bienvenido"}</h1>
        <p>Resumen general del taller y vencimientos de carga.</p>
      </div>

      <div className="inicio__kpis">
        <Link to="/clientes" className="kpi-card">
          <span className="kpi-card__label">Clientes</span>
          <strong className="kpi-card__valor">—</strong>
        </Link>
        <Link to="/matafuegos" className="kpi-card">
          <span className="kpi-card__label">Matafuegos activos</span>
          <strong className="kpi-card__valor">—</strong>
        </Link>
        <Link to="/mantenimiento" className="kpi-card">
          <span className="kpi-card__label">En taller</span>
          <strong className="kpi-card__valor">—</strong>
        </Link>
        <Link to="/notificaciones" className="kpi-card">
          <span className="kpi-card__label">Notificaciones pendientes</span>
          <strong className="kpi-card__valor">
            {NOTIFICACIONES_PENDIENTES.length}
          </strong>
        </Link>
      </div>

      <div className="inicio__listas">
        <Lista
          titulo="Próximos vencimientos de carga"
          columnas={COLUMNAS_VENCIMIENTOS}
          items={VENCIMIENTOS_PROXIMOS}
          emptyMessage="No hay vencimientos de carga próximos."
          action={<Link to="/matafuegos">Ver todos</Link>}
        />

        <Lista
          titulo="Notificaciones pendientes"
          columnas={COLUMNAS_NOTIFICACIONES}
          items={NOTIFICACIONES_PENDIENTES}
          emptyMessage="No hay notificaciones pendientes."
          action={<Link to="/notificaciones">Ver todas</Link>}
        />
      </div>
    </div>
  );
}

export default Inicio;