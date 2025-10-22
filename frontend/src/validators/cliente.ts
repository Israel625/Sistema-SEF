import { z } from 'zod';

export const clienteSchema = z.object({
  razaoSocial: z.string().min(1, 'Razão social é obrigatória'),
  nomeFantasia: z.string().optional(),
  cnpj: z.string().regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, 'CNPJ inválido'),
  inscricaoEstadual: z.string().optional(),
  representanteLegal: z.object({
    nome: z.string().min(1, 'Nome do representante é obrigatório'),
    cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'CPF inválido'),
    rg: z.string().min(1, 'RG é obrigatório')
  }),
  contatos: z.object({
    email: z.string().email('Email inválido'),
    telefone: z.string().min(10, 'Telefone inválido'),
    whatsapp: z.string().optional()
  })
});

export type ClienteFormData = z.infer<typeof clienteSchema>;