import express from 'express';
import cors from 'cors';
import usuariosRoutes from './modules/usuarios/usuarios.routes.js';
import clientesRoutes from './modules/clientes/clientes.router.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
//convierte la informacion a formato JSON
app.use(express.json());

app.use('/api/auth', usuariosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/clientes', clientesRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

export default app;