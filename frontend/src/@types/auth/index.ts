export interface User {
  id: string;
  email: string;
  nome: string;
  tipo: 'ADMIN' | 'CLIENTE';
  clienteId?: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}