import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import './App.css'

function App() {

  return (
     <main className="app-main">
        <Routes>
          {/*Ruta publica*/}
          <Route path="/login" element={<Login />} />

        </Routes>

     </main>
  );
}

export default App
