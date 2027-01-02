import {  Routes, Route, Outlet} from 'react-router-dom';
import { Login } from './pages/Login';
import EstadoCarga from './components/EstadoCarga.jsx'
import './App.css';
import Inicio from './pages/Inicio.jsx';
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from './components/Navbar.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Clientes from './pages/Clientes.jsx';

function App() {

  return (
      <main className="app-main">
        <Routes>

          {/* Ruta pública (sin Navbar) */}
            <Route path="/login" element={<Login />} />

          {/* Rutas protegidas (con Navbar) */}
          <Route
            element={
              <ProtectedRoute>
                <div className="app">
                  <Navbar />
                  <main className="app-main">
                    <Outlet />
                  </main>
                </div>
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Inicio />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/matafuegos"  />
            <Route path="/mantenimiento"  />
            <Route path="/notificaciones"  />
            <Route path="/usuarios" element={<Usuarios />} />
          </Route>

          <Route path="*" element={<div className="contenedor seccion"><EstadoCarga tipo="vacio" mensaje="Página no encontrada." /></div>} />
        </Routes>

     </main>
    
  );
}

export default App
