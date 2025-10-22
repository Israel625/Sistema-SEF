import { Request, Response } from 'express';
import { FinanceiroService } from '../../models/financeiro/FinanceiroService';

export class FinanceiroController {
  private financeiroService = new FinanceiroService();

  async getFaturas(req: Request, res: Response) {
    try {
      const faturas = await this.financeiroService.getFaturas();
      res.json(faturas);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar faturas' });
    }
  }

  async createFatura(req: Request, res: Response) {
    try {
      const fatura = await this.financeiroService.createFatura(req.body);
      res.status(201).json(fatura);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao criar fatura' });
    }
  }

  async marcarPaga(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const fatura = await this.financeiroService.marcarPaga(id);
      res.json(fatura);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao marcar fatura como paga' });
    }
  }

  async gerarFaturasRecorrentes(req: Request, res: Response) {
    try {
      const faturas = await this.financeiroService.gerarFaturasRecorrentes();
      res.json({ message: `${faturas.length} faturas geradas`, faturas });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao gerar faturas recorrentes' });
    }
  }

  async getRelatorio(req: Request, res: Response) {
    try {
      const relatorio = await this.financeiroService.getRelatorio();
      res.json(relatorio);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao gerar relatório' });
    }
  }

  async getFaturasPendentes(req: Request, res: Response) {
    try {
      const faturas = await this.financeiroService.getFaturasPendentes();
      res.json(faturas);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar faturas pendentes' });
    }
  }
}