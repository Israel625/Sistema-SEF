export interface Cliente {
  id: string;
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  inscricaoEstadual?: string;
  representanteLegal: {
    nome: string;
    cpf: string;
    rg: string;
  };
  contatos: {
    email: string;
    telefone: string;
    whatsapp?: string;
  };
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    uf: string;
  };
  documentos: string[];
  status: 'ATIVO' | 'INATIVO' | 'PENDENTE';
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateClienteRequest {
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  inscricaoEstadual?: string;
  representanteLegal: {
    nome: string;
    cpf: string;
    rg: string;
  };
  contatos: {
    email: string;
    telefone: string;
    whatsapp?: string;
  };
}