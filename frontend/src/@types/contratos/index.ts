export interface Contrato {
  id: string;
  clienteId: string;
  enderecoId: string;
  numeroContrato: string;
  dataInicio: Date;
  dataFim: Date;
  valorMensal: number;
  plano: 'MENSAL' | 'TRIMESTRAL' | 'SEMESTRAL' | 'ANUAL';
  status: 'RASCUNHO' | 'ATIVO' | 'CANCELADO' | 'VENCIDO';
  assinaturaDigital?: {
    assinadoEm: Date;
    hashDocumento: string;
    provedor: string;
  };
  renovacaoAutomatica: boolean;
  observacoes?: string;
  createdAt: Date;
  updatedAt: Date;
  cliente?: any;
  endereco?: any;
  faturas?: any[];
}

export interface CreateContratoRequest {
  clienteId: string;
  enderecoId: string;
  dataInicio: Date;
  dataFim: Date;
  plano: 'MENSAL' | 'TRIMESTRAL' | 'SEMESTRAL' | 'ANUAL';
  renovacaoAutomatica: boolean;
  observacoes?: string;
}