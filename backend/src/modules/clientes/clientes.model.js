import { asc, eq } from 'drizzle-orm';
import { db } from '../../config/db.js';
import { clientes } from '../../config/schema.js';

const COLUMNAS_CLIENTE = {
  id: clientes.id,
  razon_social: clientes.razon_social,
  cuit: clientes.cuit,
  direccion: clientes.direccion,
  telefono: clientes.telefono,
  email: clientes.email,
  created_at: clientes.created_at,
};

export function findAll() {
  return db
    .select(COLUMNAS_CLIENTE)
    .from(clientes)
    .orderBy(asc(clientes.razon_social));
}

export async function findById(id) {
  const [cliente] = await db
    .select(COLUMNAS_CLIENTE)
    .from(clientes)
    .where(eq(clientes.id, id));
  return cliente ?? null;
}

export async function create(datos) {
  const [nuevoCliente] = await db
    .insert(clientes)
    .values(datos)
    .returning(COLUMNAS_CLIENTE);
  return nuevoCliente;
}

export async function update(id, datos) {
  const [actualizado] = await db
    .update(clientes)
    .set(datos)
    .where(eq(clientes.id, id))
    .returning(COLUMNAS_CLIENTE);
  return actualizado ?? null;
}

export async function remove(id) {
  const [eliminado] = await db
    .delete(clientes)
    .where(eq(clientes.id, id))
    .returning({ id: clientes.id });
  return eliminado ?? null;
}