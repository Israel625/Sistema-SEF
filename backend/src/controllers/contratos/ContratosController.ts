import { Request, Response } from 'express';
import { ContratosService } from '../../models/contratos/ContratosService';
import { PDFService } from '../../services/PDFService';

export class ContratosController {
  private contratosService = new ContratosService();
  private pdfService = new PDFService();

  async getAll(req: Request, res: Response) {
    try {
      const contratos = await this.contratosService.findAll();
      res.json(contratos);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar contratos' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contrato = await this.contratosService.findById(id);
      
      if (!contrato) {
        return res.status(404).json({ error: 'Contrato não encontrado' });
      }
      
      res.json(contrato);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar contrato' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const contrato = await this.contratosService.create(req.body);
      res.status(201).json(contrato);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao criar contrato' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contrato = await this.contratosService.update(id, req.body);
      res.json(contrato);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar contrato' });
    }
  }

  async assinar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contrato = await this.contratosService.assinarContrato(id, req.body);
      res.json(contrato);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao assinar contrato' });
    }
  }

  async cancelar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contrato = await this.contratosService.cancelarContrato(id);
      res.json(contrato);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao cancelar contrato' });
    }
  }

  async gerarContratoPDF(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const pdf = await this.pdfService.gerarContratoPDF(id);
      
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=contrato-${id}.pdf`);
      res.send(pdf);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao gerar PDF do contrato' });
    }
  }

  async gerarComprovantePDF(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const pdf = await this.pdfService.gerarComprovantePDF(id);
      
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=comprovante-${id}.pdf`);
      res.send(pdf);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao gerar comprovante PDF' });
    }
  }
}