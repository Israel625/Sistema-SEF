import { Router } from 'express';
import { CorrespondenciasController } from '../controllers/correspondencias/CorrespondenciasController';

const router = Router();
const correspondenciasController = new CorrespondenciasController();

router.get('/', correspondenciasController.getAll.bind(correspondenciasController));
router.get('/contrato/:contratoId', correspondenciasController.getByContrato.bind(correspondenciasController));
router.post('/', correspondenciasController.create.bind(correspondenciasController));
router.post('/:id/retirada', correspondenciasController.marcarRetirada.bind(correspondenciasController));
router.post('/:id/digitalizar', correspondenciasController.digitalizar.bind(correspondenciasController));

export { router as correspondenciasRoutes };