import { prisma } from '../../config/database';

export class FinanceiroService {
  async getFaturas() {
    return prisma.fatura.findMany({
      include: {
        contrato: {
          include: {
            cliente: true
          }
        }
      },
      orderBy: {
        vencimento: 'desc'
      }
    });
  }

  async createFatura(data: any) {
    const numero = await this.gerarNumeroFatura();
    
    return prisma.fatura.create({
      data: {
        ...data,
        numero,
        vencimento: new Date(data.vencimento)
      },
      include: {
        contrato: {
          include: {
            cliente: true
          }
        }
      }
    });
  }

  async marcarPaga(id: string) {
    return prisma.fatura.update({
      where: { id },
      data: {
        status: 'PAGA',
        dataPagamento: new Date()
      }
    });
  }

  async gerarFaturasRecorrentes() {
    const contratosAtivos = await prisma.contrato.findMany({
      where: { status: 'ATIVO' },
      include: { cliente: true }
    });

    const faturas = [];
    const proximoMes = new Date();
    proximoMes.setMonth(proximoMes.getMonth() + 1);

    for (const contrato of contratosAtivos) {
      // Verificar se já existe fatura para o próximo mês
      const faturaExistente = await prisma.fatura.findFirst({
        where: {
          contratoId: contrato.id,
          vencimento: {
            gte: new Date(proximoMes.getFullYear(), proximoMes.getMonth(), 1),
            lt: new Date(proximoMes.getFullYear(), proximoMes.getMonth() + 1, 1)
          }
        }
      });

      if (!faturaExistente) {
        const vencimento = new Date(proximoMes.getFullYear(), proximoMes.getMonth(), 10);
        
        const fatura = await this.createFatura({
          contratoId: contrato.id,
          valor: contrato.valorMensal,
          vencimento,
          descricao: `Mensalidade ${vencimento.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}`
        });
        
        faturas.push(fatura);
      }
    }

    return faturas;
  }

  async getRelatorio() {
    const hoje = new Date();
    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    const fimMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);

    const [receitaTotal, receitaMes, faturasPendentes, faturasPagas, todasFaturas] = await Promise.all([
      prisma.fatura.aggregate({
        where: { status: 'PAGA' },
        _sum: { valor: true }
      }),
      prisma.fatura.aggregate({
        where: {
          status: 'PAGA',
          dataPagamento: {
            gte: inicioMes,
            lte: fimMes
          }
        },
        _sum: { valor: true }
      }),
      prisma.fatura.count({
        where: { status: 'PENDENTE' }
      }),
      prisma.fatura.count({
        where: { status: 'PAGA' }
      }),
      prisma.fatura.findMany({
        where: {
          vencimento: { lt: hoje },
          status: 'PENDENTE'
        }
      })
    ]);

    // Marcar faturas vencidas
    if (todasFaturas.length > 0) {
      await prisma.fatura.updateMany({
        where: {
          id: { in: todasFaturas.map(f => f.id) }
        },
        data: { status: 'VENCIDA' }
      });
    }

    const inadimplencia = await prisma.fatura.aggregate({
      where: { status: 'VENCIDA' },
      _sum: { valor: true }
    });

    return {
      receitaTotal: Number(receitaTotal._sum.valor || 0),
      receitaMes: Number(receitaMes._sum.valor || 0),
      faturasPendentes,
      faturasPagas,
      inadimplencia: Number(inadimplencia._sum.valor || 0)
    };
  }

  async getFaturasPendentes() {
    return prisma.fatura.findMany({
      where: {
        status: { in: ['PENDENTE', 'VENCIDA'] }
      },
      include: {
        contrato: {
          include: {
            cliente: true
          }
        }
      },
      orderBy: {
        vencimento: 'asc'
      }
    });
  }

  private async gerarNumeroFatura(): Promise<string> {
    const count = await prisma.fatura.count();
    const ano = new Date().getFullYear();
    const mes = String(new Date().getMonth() + 1).padStart(2, '0');
    return `FAT-${ano}${mes}-${String(count + 1).padStart(4, '0')}`;
  }
}