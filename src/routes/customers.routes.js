import { Router } from 'express';
import * as controller from '../controllers/customers.controller.js';

const router = Router();

router.get('/', controller.getAll);       // Listar todos
router.get('/:id', controller.getById);   // Buscar por ID
router.post('/', controller.create);      // Criar
router.put('/:id', controller.update);    // Atualizar
router.delete('/:id', controller.remove); // Deletar

export default router;


