import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as usuariosModel from './usuarios.model.js';

export const registrar = async ({ nombre, email, password, rol }) => {
  const existe = await usuariosModel.buscarPorEmail(email);
  if (existe) {
    const error = new Error('El email ya está registrado');
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  return await usuariosModel.crearUsuario({ nombre, email, passwordHash, rol });
};

export const login = async ({ email, password }) => {
  const usuario = await usuariosModel.buscarPorEmail(email);
  if (!usuario || !usuario.activo) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const passwordValida = await bcrypt.compare(password, usuario.password_hash);
  if (!passwordValida) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const payload = { id: usuario.id, email: usuario.email, rol: usuario.rol };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
  };
};

export const obtenerTodos = async () => {
  return await usuariosModel.listarUsuarios();
};