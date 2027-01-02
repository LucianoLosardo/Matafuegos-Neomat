const API_URL = `${import.meta.env.VITE_API_URL || ''}/api`;
import { obtenerToken } from '../context/AuthContext.jsx';

async function pedir(ruta, opciones = {}) {
  const token = obtenerToken();

  const headers = {
    ...(opciones.headers || {}),
  };

  // Solo agregamos Content-Type si hay body y no es FormData
  if (opciones.body && !(opciones.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('No se pudo conectar con el servidor');
  }

  // Si llega HTML (index.html) en vez de JSON, el pedido no llegó a la API:
  // en desarrollo el backend no está corriendo; en producción falta VITE_API_URL.
  const tipo = respuesta.headers.get('content-type') || '';
  if (!tipo.includes('application/json')) {
    throw new Error(
      import.meta.env.DEV
        ? 'No se pudo conectar con la API. ¿Está corriendo el backend (cd backend; npm run dev)?'
        : 'No se pudo conectar con la API. Revisá la variable VITE_API_URL del deploy.'
    );
  }

  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => ({}));
    const mensajeBackend = cuerpo.error || cuerpo.mensaje || cuerpo.message;
    const error = new Error(
      mensajeBackend || `Error ${respuesta.status} al consultar el servidor`
    );
    error.status = respuesta.status;
    error.detalles = cuerpo.detalles ?? cuerpo.errores ?? cuerpo.errors;
    throw error;
  }

  return respuesta.json();
}

function enviar(ruta, method, datos) {
  return pedir(ruta, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
}

// USUARIOS
// POST /api/usuarios/login 
export function iniciarSesion(credenciales) {
  return enviar('/usuarios/login', 'POST', credenciales);
}

export function obtenerUsuarios() {
  return pedir('/usuarios');
}

export function crearUsuario(datos) {
  return pedir('/usuarios', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
}

//CLIENTES
export function obtenerClientes() {
  return pedir('/clientes');
}

export function crearCliente(datos) {
  return pedir('/clientes', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
}

export function actualizarCliente(id, datos) {
  return pedir(`/clientes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(datos),
  });
}

export function eliminarCliente(id) {
  return pedir(`/clientes/${id}`, {
    method: 'DELETE',
  });
}