import { Router } from 'express';
import customersRoutes from './customers.routes.js';

const router = Router();

// Rota de teste
router.get('/', (req, res) => res.json({ message: 'API v1 funcionando!' }));

// Conectar as rotas de customers
router.use('/customers', customersRoutes);

export default router;
