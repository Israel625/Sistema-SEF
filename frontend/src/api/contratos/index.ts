import { api } from '../config';
import { Contrato } from '../../@types/contratos';

export const contratosApi = {
  getAll: () => api.get<Contrato[]>('/contratos'),
  getById: (id: string) => api.get<Contrato>(`/contratos/${id}`),
  create: (data: any) => api.post<Contrato>('/contratos', data),
  update: (id: string, data: any) => api.put<Contrato>(`/contratos/${id}`, data),
  assinar: (id: string, data: any) => api.post<Contrato>(`/contratos/${id}/assinar`, data),
  cancelar: (id: string) => api.post<Contrato>(`/contratos/${id}/cancelar`),
  
  downloadContratoPDF: async (id: string) => {
    const response = await api.get(`/contratos/${id}/pdf/contrato`, {
      responseType: 'blob'
    });
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contrato-${id}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
  },
  
  downloadComprovantePDF: async (id: string) => {
    const response = await api.get(`/contratos/${id}/pdf/comprovante`, {
      responseType: 'blob'
    });
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `comprovante-${id}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
};