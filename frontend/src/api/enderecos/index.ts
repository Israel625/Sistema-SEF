import { api } from '../config';
import { EnderecoFiscal } from '../../@types/enderecos';

export const enderecosApi = {
  getAll: () => api.get<EnderecoFiscal[]>('/enderecos'),
  getDisponiveis: () => api.get<EnderecoFiscal[]>('/enderecos/disponiveis'),
  getById: (id: string) => api.get<EnderecoFiscal>(`/enderecos/${id}`),
  create: (data: any) => api.post<EnderecoFiscal>('/enderecos', data),
  update: (id: string, data: any) => api.put<EnderecoFiscal>(`/enderecos/${id}`, data),
  delete: (id: string) => api.delete(`/enderecos/${id}`)
};