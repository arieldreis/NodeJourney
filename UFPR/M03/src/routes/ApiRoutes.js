import { Router } from 'express';
import { createClient, updateClient, deleteClient } from '../controllers/ApiController.js';

const router = Router();

router.post('/', createClient);
router.put('/atualizar/:id', updateClient);
router.delete('/deletar/:id', deleteClient);

export default router; 