export interface EnderecoFiscal {
  id: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  capacidadeMaxima: number;
  capacidadeAtual: number;
  status: 'DISPONIVEL' | 'EM_USO' | 'MANUTENCAO';
  fotos: string[];
  documentos: string[];
  coordenadas: {
    lat: number;
    lng: number;
  };
  valorMensal: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEnderecoRequest {
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  capacidadeMaxima: number;
  valorMensal: number;
}