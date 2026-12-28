import { z } from 'zod';
import * as usuariosService from './usuarios.serv.js';

const registroSchema = z.object({
  nombre: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  rol: z.enum(['admin', 'operador', 'tecnico']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const registrar = async (req, res) => {
  const parsed = registroSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ mensaje: 'Datos inválidos', errores: parsed.error.flatten() });
  }

  try {
    const usuario = await usuariosService.registrar(parsed.data);
    res.status(201).json(usuario);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ mensaje: error.message });
  }
};

export const login = async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ mensaje: 'Datos inválidos', errores: parsed.error.flatten() });
  }

  try {
    const resultado = await usuariosService.login(parsed.data);
    res.json(resultado);
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message });
  }
};

export const listar = async (req, res) => {
  try {
    const usuarios = await usuariosService.obtenerTodos();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios' });
  }
};