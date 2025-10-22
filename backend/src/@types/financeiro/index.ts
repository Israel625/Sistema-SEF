export interface FaturaData {
  id: string;
  numero: string;
  valor: number;
  vencimento: Date;
  descricao?: string;
  status: 'PENDENTE' | 'PAGA' | 'VENCIDA' | 'CANCELADA';
  dataPagamento?: Date;
  contratoId: string;
  contrato?: {
    cliente: {
      razaoSocial: string;
      cnpj: string;
    };
  };
}

export interface CreateFaturaRequest {
  contratoId: string;
  valor: number;
  vencimento: Date;
  descricao?: string;
}

export interface RelatorioFinanceiro {
  receitaTotal: number;
  receitaMes: number;
  faturasPendentes: number;
  faturasPagas: number;
  inadimplencia: number;
}