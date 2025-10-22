import { api } from '../config';
import { Correspondencia } from '../../@types/correspondencias';

export const correspondenciasApi = {
  getAll: () => api.get<Correspondencia[]>('/correspondencias'),
  getByContrato: (contratoId: string) => api.get<Correspondencia[]>(`/correspondencias/contrato/${contratoId}`),
  create: (data: any) => api.post<Correspondencia>('/correspondencias', data),
  marcarRetirada: (id: string) => api.post<Correspondencia>(`/correspondencias/${id}/retirada`),
  digitalizar: (id: string, arquivos: string[]) => api.post<Correspondencia>(`/correspondencias/${id}/digitalizar`, { arquivos })
};