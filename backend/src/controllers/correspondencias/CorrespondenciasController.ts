import { Request, Response } from 'express';
import { CorrespondenciasService } from '../../models/correspondencias/CorrespondenciasService';

export class CorrespondenciasController {
  private correspondenciasService = new CorrespondenciasService();

  async getAll(req: Request, res: Response) {
    try {
      const correspondencias = await this.correspondenciasService.findAll();
      res.json(correspondencias);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar correspondências' });
    }
  }

  async getByContrato(req: Request, res: Response) {
    try {
      const { contratoId } = req.params;
      const correspondencias = await this.correspondenciasService.findByContrato(contratoId);
      res.json(correspondencias);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar correspondências' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const correspondencia = await this.correspondenciasService.create(req.body);
      res.status(201).json(correspondencia);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao registrar correspondência' });
    }
  }

  async marcarRetirada(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const correspondencia = await this.correspondenciasService.marcarRetirada(id);
      res.json(correspondencia);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao marcar retirada' });
    }
  }

  async digitalizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const correspondencia = await this.correspondenciasService.digitalizar(id, req.body.arquivos);
      res.json(correspondencia);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao digitalizar correspondência' });
    }
  }
}