import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import EstadoCarga from './components/EstadoCarga.jsx'
import './App.css';

function App() {

  return (
     <main className="app-main">
        <Routes>
          {/*Ruta publica*/}
          <Route path="/login" element={<Login />} />

          <Route path="*" element={<div className="contenedor seccion"><EstadoCarga tipo="vacio" mensaje="Página no encontrada." /></div>} />
        </Routes>

     </main>
  );
}

export default App
