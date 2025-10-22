import { prisma } from '../../config/database';

export class CorrespondenciasService {
  async findAll() {
    return prisma.correspondencia.findMany({
      include: {
        contrato: {
          include: {
            cliente: true,
            endereco: true
          }
        }
      },
      orderBy: {
        dataRecebimento: 'desc'
      }
    });
  }

  async findByContrato(contratoId: string) {
    return prisma.correspondencia.findMany({
      where: { contratoId },
      orderBy: {
        dataRecebimento: 'desc'
      }
    });
  }

  async create(data: any) {
    return prisma.correspondencia.create({
      data: {
        ...data,
        dataRecebimento: new Date()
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

  async marcarRetirada(id: string) {
    return prisma.correspondencia.update({
      where: { id },
      data: {
        retirada: true,
        dataRetirada: new Date()
      }
    });
  }

  async digitalizar(id: string, arquivos: string[]) {
    return prisma.correspondencia.update({
      where: { id },
      data: {
        digitalizada: true,
        fotos: arquivos
      }
    });
  }

  async findPendentes() {
    return prisma.correspondencia.findMany({
      where: {
        retirada: false
      },
      include: {
        contrato: {
          include: {
            cliente: true,
            endereco: true
          }
        }
      },
      orderBy: {
        dataRecebimento: 'desc'
      }
    });
  }
}