import * as clientesService from '../clientes/clientes.service.js';
import {
  crearClienteSchema,
  actualizarClienteAdminSchema,
  actualizarClienteOperadorSchema,
} from '../../config/cliente.schema.js';

  function parsearId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function manejarError(res, err, mensajePorDefecto) {
  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(mensajePorDefecto, err);
  return res.status(500).json({ error: mensajePorDefecto });
}

export async function listarClientes(req, res) {
  try {
    const lista = await clientesService.listarClientes();
    return res.json(lista);
  } catch (err) {
    return manejarError(res, err, 'Error al obtener los clientes.');
  }
}

export async function obtenerClientePorId(req, res) {
  const id = parsearId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'ID de cliente inválido.' });
  }

  try {
    const cliente = await clientesService.obtenerCliente(id);
    return res.json(cliente);
  } catch (err) {
    return manejarError(res, err, 'Error al obtener el cliente.');
  }
}

export async function crearCliente(req, res) {
  const resultado = crearClienteSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({
      error: resultado.error.issues[0]?.message || 'Datos inválidos.',
      detalles: resultado.error.flatten().fieldErrors,
    });
  }

  try {
    const nuevoCliente = await clientesService.crearCliente(resultado.data);
    return res.status(201).json(nuevoCliente);
  } catch (err) {
    return manejarError(res, err, 'Error al crear el cliente.');
  }
}

export async function actualizarCliente(req, res) {
  const id = parsearId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'ID de cliente inválido.' });
  }

  const esAdmin = req.usuario?.rol === 'admin';
  const schema = esAdmin
    ? actualizarClienteAdminSchema
    : actualizarClienteOperadorSchema;

  const resultado = schema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({
      error: resultado.error.issues[0]?.message || 'Datos inválidos.',
      detalles: resultado.error.flatten().fieldErrors,
    });
  }

  try {
    const actualizado = await clientesService.actualizarCliente(id, resultado.data);
    return res.json(actualizado);
  } catch (err) {
    return manejarError(res, err, 'Error al actualizar el cliente.');
  }
}

export async function eliminarCliente(req, res) {
  const id = parsearId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'ID de cliente inválido.' });
  }

  try {
    const eliminado = await clientesService.eliminarCliente(id);
    return res.json({ mensaje: 'Cliente eliminado correctamente.', id: eliminado.id });
  } catch (err) {
    return manejarError(res, err, 'Error al eliminar el cliente.');
  }
}