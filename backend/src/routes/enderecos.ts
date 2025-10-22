import { Router } from 'express';
import { EnderecosController } from '../controllers/enderecos/EnderecosController';

const router = Router();
const enderecosController = new EnderecosController();

router.get('/', enderecosController.getAll.bind(enderecosController));
router.get('/disponiveis', enderecosController.getAll.bind(enderecosController));
router.get('/:id', enderecosController.getById.bind(enderecosController));
router.post('/', enderecosController.create.bind(enderecosController));
router.put('/:id', enderecosController.update.bind(enderecosController));
router.delete('/:id', enderecosController.delete.bind(enderecosController));

export { router as enderecosRoutes };