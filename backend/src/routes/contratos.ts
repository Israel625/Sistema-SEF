import { Router } from 'express';
import { ContratosController } from '../controllers/contratos/ContratosController';

const router = Router();
const contratosController = new ContratosController();

router.get('/', contratosController.getAll.bind(contratosController));
router.get('/:id', contratosController.getById.bind(contratosController));
router.post('/', contratosController.create.bind(contratosController));
router.put('/:id', contratosController.update.bind(contratosController));
router.post('/:id/assinar', contratosController.assinar.bind(contratosController));
router.post('/:id/cancelar', contratosController.cancelar.bind(contratosController));
router.get('/:id/pdf/contrato', contratosController.gerarContratoPDF.bind(contratosController));
router.get('/:id/pdf/comprovante', contratosController.gerarComprovantePDF.bind(contratosController));

export { router as contratosRoutes };