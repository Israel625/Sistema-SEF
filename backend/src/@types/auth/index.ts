export interface User {
  id: string;
  email: string;
  nome: string;
  tipo: 'admin' | 'cliente';
  clienteId?: string;
  createdAt: Date;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}