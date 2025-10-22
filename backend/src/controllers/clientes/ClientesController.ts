import { Request, Response } from 'express';
import { ClientesService } from '../../models/clientes/ClientesService';
import { CreateClienteDTO } from '../../@types/clientes';

export class ClientesController {
  private clientesService = new ClientesService();

  async getAll(req: Request, res: Response) {
    try {
      const clientes = await this.clientesService.findAll();
      res.json(clientes);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar clientes' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cliente = await this.clientesService.findById(id);
      
      if (!cliente) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }
      
      res.json(cliente);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar cliente' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const clienteData: CreateClienteDTO = req.body;
      const cliente = await this.clientesService.create(clienteData);
      res.status(201).json(cliente);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao criar cliente' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const cliente = await this.clientesService.update(id, updateData);
      res.json(cliente);
    } catch (error) {
      res.status(400).json({ error: 'Erro ao atualizar cliente' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await this.clientesService.delete(id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Erro ao deletar cliente' });
    }
  }
}