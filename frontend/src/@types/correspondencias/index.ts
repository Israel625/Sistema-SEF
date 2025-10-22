export interface Correspondencia {
  id: string;
  remetente: string;
  destinatario: string;
  tipoDocumento?: string;
  observacoes?: string;
  fotos: string[];
  digitalizada: boolean;
  retirada: boolean;
  dataRecebimento: Date;
  dataRetirada?: Date;
  contratoId: string;
  contrato?: {
    cliente: {
      razaoSocial: string;
    };
  };
}

export interface CreateCorrespondenciaRequest {
  remetente: string;
  destinatario: string;
  tipoDocumento?: string;
  observacoes?: string;
  contratoId: string;
}