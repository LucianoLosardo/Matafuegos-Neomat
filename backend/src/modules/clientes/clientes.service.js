import * as clientesModel from '../clientes/clientes.model.js'

function crearError(mensaje, status = 500) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

export async function listarClientes(model = clientesModel) {
  return model.findAll();
}

export async function obtenerCliente(id, model = clientesModel) {
  const cliente = await model.findById(id);
  if (!cliente) {
    throw crearError('Cliente no encontrado.', 404);
  }
  return cliente;
}

export async function crearCliente(datos, model = clientesModel) {
  try {
    return await model.create(datos);
  } catch (err) {
    if (err.code === '23505' || err.cause?.code === '23505') {
      throw crearError('Ya existe un cliente con ese CUIT o email.', 409);
    }
    throw err;
  }
}

export async function actualizarCliente(id, datos, model = clientesModel) {
  const actualizado = await model.update(id, datos);
  if (!actualizado) {
    throw crearError('Cliente no encontrado.', 404);
  }
  return actualizado;
}

export async function eliminarCliente(id, model = clientesModel) {
  try {
    const eliminado = await model.remove(id);
    if (!eliminado) {
      throw crearError('Cliente no encontrado.', 404);
    }
    return eliminado;
  } catch (err) {
    if (err.code === '23503' || err.cause?.code === '23503') {
      throw crearError(
        'No se puede eliminar el cliente porque tiene matafuegos asociados.',
        409
      );
    }
    throw err;
  }
}