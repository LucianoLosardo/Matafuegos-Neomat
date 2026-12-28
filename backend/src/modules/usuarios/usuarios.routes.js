import { Router } from 'express';
import * as usuariosController from './usuarios.controller.js';
import { verifyToken, verifyAdmin } from '../../middlewares/auth.middleware.js';

const router = Router();

// Rutas públicas de autenticación
router.post('/login', usuariosController.login);

// Rutas protegidas (solo admin)
router.post('/', verifyToken, verifyAdmin, usuariosController.registrar);
router.get('/', verifyToken, verifyAdmin, usuariosController.listar);

export default router;