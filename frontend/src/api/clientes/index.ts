import { api } from '../config';
import { Cliente, CreateClienteRequest } from '../../@types/clientes';

export const clientesApi = {
  getAll: () => api.get<Cliente[]>('/clientes'),
  getById: (id: string) => api.get<Cliente>(`/clientes/${id}`),
  create: (data: CreateClienteRequest) => api.post<Cliente>('/clientes', data),
  update: (id: string, data: Partial<Cliente>) => api.put<Cliente>(`/clientes/${id}`, data),
  delete: (id: string) => api.delete(`/clientes/${id}`),
  uploadDocumento: (id: string, file: File) => {
    const formData = new FormData();
    formData.append('documento', file);
    return api.post(`/clientes/${id}/documentos`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};