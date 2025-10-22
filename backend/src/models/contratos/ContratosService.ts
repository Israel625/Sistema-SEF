import { prisma } from '../../config/database';

export class ContratosService {
  async findAll() {
    return prisma.contrato.findMany({
      include: {
        cliente: true,
        endereco: true,
        faturas: true
      }
    });
  }

  async findById(id: string) {
    return prisma.contrato.findUnique({
      where: { id },
      include: {
        cliente: true,
        endereco: true,
        correspondencias: true,
        faturas: true
      }
    });
  }

  async create(data: any) {
    const numeroContrato = await this.gerarNumeroContrato();
    
    return prisma.$transaction(async (tx) => {
      const contrato = await tx.contrato.create({
        data: {
          ...data,
          numeroContrato,
          dataInicio: new Date(data.dataInicio),
          dataFim: new Date(data.dataFim)
        },
        include: {
          cliente: true,
          endereco: true
        }
      });

      // Atualizar capacidade do endereço
      await tx.enderecoFiscal.update({
        where: { id: data.enderecoId },
        data: {
          capacidadeAtual: {
            increment: 1
          }
        }
      });

      // Gerar primeira fatura
      const vencimento = new Date();
      vencimento.setDate(vencimento.getDate() + 30);
      
      await tx.fatura.create({
        data: {
          numero: `FAT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0')}`,
          valor: data.valorMensal,
          vencimento,
          descricao: 'Primeira mensalidade',
          contratoId: contrato.id
        }
      });

      return contrato;
    });
  }

  async update(id: string, data: any) {
    return prisma.contrato.update({
      where: { id },
      data,
      include: {
        cliente: true,
        endereco: true
      }
    });
  }

  async assinarContrato(id: string, assinaturaData: any) {
    return prisma.contrato.update({
      where: { id },
      data: {
        status: 'ATIVO',
        assinaturaDigital: {
          assinadoEm: new Date().toISOString(),
          hashDocumento: assinaturaData.hash,
          provedor: assinaturaData.provedor || 'interno'
        }
      }
    });
  }

  async cancelarContrato(id: string) {
    return prisma.$transaction(async (tx) => {
      const contrato = await tx.contrato.update({
        where: { id },
        data: { status: 'CANCELADO' },
        include: { endereco: true }
      });

      // Liberar capacidade do endereço
      await tx.enderecoFiscal.update({
        where: { id: contrato.enderecoId },
        data: {
          capacidadeAtual: {
            decrement: 1
          }
        }
      });

      return contrato;
    });
  }

  private async gerarNumeroContrato(): Promise<string> {
    const count = await prisma.contrato.count();
    const ano = new Date().getFullYear();
    return `SEF-${ano}-${String(count + 1).padStart(4, '0')}`;
  }
}