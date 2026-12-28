import { eq, asc } from 'drizzle-orm';
import { db } from '../../config/db.js';
import { usuarios } from '../../config/schema.js';

export const buscarPorEmail = async (email) => {
  const [usuario] = await db
    .select({
      id: usuarios.id,
      nombre: usuarios.nombre,
      email: usuarios.email,
      password_hash: usuarios.passwordHash, // mantenemos el nombre que espera tu service
      rol: usuarios.rol,
      activo: usuarios.activo,
    })
    .from(usuarios)
    .where(eq(usuarios.email, email));

  return usuario;
};

export const crearUsuario = async ({ nombre, email, passwordHash, rol = 'operador' }) => {
  const [nuevoUsuario] = await db
    .insert(usuarios)
    .values({
      nombre,
      email,
      passwordHash,
      rol,
    })
    .returning({
      id: usuarios.id,
      nombre: usuarios.nombre,
      email: usuarios.email,
      rol: usuarios.rol,
      activo: usuarios.activo,
      createdAt: usuarios.createdAt,
    });

  return nuevoUsuario;
};

export const listarUsuarios = async () => {
  return await db
    .select({
      id: usuarios.id,
      nombre: usuarios.nombre,
      email: usuarios.email,
      rol: usuarios.rol,
      activo: usuarios.activo,
      createdAt: usuarios.createdAt,
    })
    .from(usuarios)
    .orderBy(asc(usuarios.id));
};