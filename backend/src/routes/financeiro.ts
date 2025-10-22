import { Router } from 'express';
import { FinanceiroController } from '../controllers/financeiro/FinanceiroController';
import { authMiddleware, adminOnly } from '../middlewares/auth';

const router = Router();
const financeiroController = new FinanceiroController();

router.use(authMiddleware);
router.use(adminOnly);

router.get('/faturas', financeiroController.getFaturas.bind(financeiroController));
router.get('/faturas/pendentes', financeiroController.getFaturasPendentes.bind(financeiroController));
router.post('/faturas', financeiroController.createFatura.bind(financeiroController));
router.post('/faturas/:id/pagar', financeiroController.marcarPaga.bind(financeiroController));
router.post('/faturas/gerar-recorrentes', financeiroController.gerarFaturasRecorrentes.bind(financeiroController));
router.get('/relatorio', financeiroController.getRelatorio.bind(financeiroController));

export { router as financeiroRoutes };