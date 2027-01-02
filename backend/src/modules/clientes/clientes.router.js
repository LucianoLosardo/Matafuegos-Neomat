import { Router } from 'express';
import {
  listarClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
} from '../clientes/clientes.controller.js';
import { verifyToken, verifyAdmin } from '../../middlewares/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', listarClientes);
router.get('/:id', obtenerClientePorId);
router.post('/', verifyAdmin, crearCliente);
router.patch('/:id', actualizarCliente);
router.delete('/:id', verifyAdmin, eliminarCliente);

export default router;