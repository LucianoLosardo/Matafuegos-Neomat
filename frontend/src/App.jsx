import {  Routes, Route, Outlet} from 'react-router-dom';
import { Login } from './pages/Login';
import EstadoCarga from './components/EstadoCarga.jsx'
import './App.css';
import Inicio from './pages/Inicio.jsx';
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from './components/Navbar.jsx';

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
            <Route path="/clientes"  />
            <Route path="/matafuegos"  />
            <Route path="/mantenimiento"  />
            <Route path="/notificaciones"  />
          </Route>

          <Route path="*" element={<div className="contenedor seccion"><EstadoCarga tipo="vacio" mensaje="Página no encontrada." /></div>} />
        </Routes>

     </main>
    
  );
}

export default App
