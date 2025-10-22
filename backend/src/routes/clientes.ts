import { Router } from 'express';
import { ClientesController } from '../controllers/clientes/ClientesController';
import { validateClienteData } from '../validators/cliente';

const router = Router();
const clientesController = new ClientesController();

router.get('/', clientesController.getAll.bind(clientesController));
router.get('/:id', clientesController.getById.bind(clientesController));
router.post('/', validateClienteData, clientesController.create.bind(clientesController));
router.put('/:id', clientesController.update.bind(clientesController));
router.delete('/:id', clientesController.delete.bind(clientesController));

export { router as clientesRoutes };