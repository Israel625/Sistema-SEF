import { Request, Response } from 'express';
import { EnderecosService } from '../../models/enderecos/EnderecosService';

export class EnderecosController {
  private enderecosService = new EnderecosService();

  async getAll(req: Request, res: Response) {
    try {
      const enderecos = await this.enderecosService.findAll();
      res.json(enderecos);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar endereços' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const endereco = await this.enderecosService.findById(id);
      
      if (!endereco) {
        return res.status(404).json({ error: 'Endereço não encontrado' });
      }
      
      res.json(endereco);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar endereço' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const endereco = await this.enderecosService.create(req.body);
      res.status(201).json(endereco);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao criar endereço' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const endereco = await this.enderecosService.update(id, req.body);
      res.json(endereco);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar endereço' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await this.enderecosService.delete(id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar endereço' });
    }
  }
}