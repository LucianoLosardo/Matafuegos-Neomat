import { startTransition } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Navbar.css";
import logoNeomat from '../assets/logo_neomat.png';

function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function cerrarSesion() {
    startTransition(() => {
      navigate("/login", { replace: true });
      logout();
    });
  }

  return (
    <header className="navbar">
      <div className="contenedor navbar__inner">
        <Link to="/" className="navbar__marca" aria-label="Ir a inicio">
           <img src={logoNeomat} alt="Logo Neomat" />
          <span>
            <strong>Neomat</strong>
          </span>
        </Link>

        <nav aria-label="Menú principal" className="navbar__enlaces">
          <NavLink
            to="/clientes"
            className={({ isActive }) =>
              isActive ? "navbar__enlace navbar__enlace--activo" : "navbar__enlace"
            }
          >
            Clientes
          </NavLink>
          <NavLink
            to="/matafuegos"
            className={({ isActive }) =>
              isActive ? "navbar__enlace navbar__enlace--activo" : "navbar__enlace"
            }
          >
            Matafuegos
          </NavLink>
          <NavLink
            to="/mantenimiento"
            className={({ isActive }) =>
              isActive ? "navbar__enlace navbar__enlace--activo" : "navbar__enlace"
            }
          >
            Mantenimiento
          </NavLink>
          <NavLink
            to="/notificaciones"
            className={({ isActive }) =>
              isActive ? "navbar__enlace navbar__enlace--activo" : "navbar__enlace"
            }
          >
            Notificaciones
          </NavLink>
          {usuario && usuario.rol === "admin" && (
            <NavLink
              to="/usuarios"
              className={({ isActive }) =>
                isActive ? "navbar__enlace navbar__enlace--activo" : "navbar__enlace"
              }
            >
              Usuarios
            </NavLink>
          )}
        </nav>

        {usuario && (
          <div className="navbar__sesion">
            <span className="navbar__usuario">
              Hola, {usuario.nombre || usuario.email}
            </span>
            <button
              type="button"
              className="navbar__salir"
              onClick={cerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;