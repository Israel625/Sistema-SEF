import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const clienteSchema = z.object({
  razaoSocial: z.string().min(1, 'Razão social é obrigatória'),
  nomeFantasia: z.string().optional(),
  cnpj: z.string().regex(/^\d{14}$/, 'CNPJ deve conter 14 dígitos'),
  inscricaoEstadual: z.string().optional(),
  representanteLegal: z.object({
    nome: z.string().min(1, 'Nome do representante é obrigatório'),
    cpf: z.string().regex(/^\d{11}$/, 'CPF deve conter 11 dígitos'),
    rg: z.string().min(1, 'RG é obrigatório')
  }),
  contatos: z.object({
    email: z.string().email('Email inválido'),
    telefone: z.string().min(10, 'Telefone deve ter pelo menos 10 dígitos'),
    whatsapp: z.string().optional()
  })
});

export const validateClienteData = (req: Request, res: Response, next: NextFunction) => {
  try {
    clienteSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Dados inválidos',
        details: error.errors
      });
    }
    next(error);
  }
};