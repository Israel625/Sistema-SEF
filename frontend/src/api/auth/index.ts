import { api } from '../config';
import { LoginRequest, LoginResponse, User } from '../../@types/auth';

export const authApi = {
  login: (data: LoginRequest) => api.post<LoginResponse>('/auth/login', data),
  me: () => api.get<User>('/auth/me'),
  register: (data: any) => api.post<User>('/auth/register', data)
};