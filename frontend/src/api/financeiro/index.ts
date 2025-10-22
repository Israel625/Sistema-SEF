import { api } from '../config';
import { Fatura, RelatorioFinanceiro, CreateFaturaRequest } from '../../@types/financeiro';

export const financeiroApi = {
  getFaturas: () => api.get<Fatura[]>('/financeiro/faturas'),
  getFaturasPendentes: () => api.get<Fatura[]>('/financeiro/faturas/pendentes'),
  createFatura: (data: CreateFaturaRequest) => api.post<Fatura>('/financeiro/faturas', data),
  marcarPaga: (id: string) => api.post<Fatura>(`/financeiro/faturas/${id}/pagar`),
  gerarRecorrentes: () => api.post('/financeiro/faturas/gerar-recorrentes'),
  getRelatorio: () => api.get<RelatorioFinanceiro>('/financeiro/relatorio')
};