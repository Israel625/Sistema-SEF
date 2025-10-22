import { prisma } from '../../config/database';

export class EnderecosService {
  async findAll() {
    return prisma.enderecoFiscal.findMany({
      include: {
        contratos: {
          include: {
            cliente: true
          }
        }
      }
    });
  }

  async findById(id: string) {
    return prisma.enderecoFiscal.findUnique({
      where: { id },
      include: {
        contratos: {
          include: {
            cliente: true
          }
        }
      }
    });
  }

  async create(data: any) {
    return prisma.enderecoFiscal.create({
      data: {
        ...data,
        coordenadas: data.coordenadas || null
      }
    });
  }

  async update(id: string, data: any) {
    return prisma.enderecoFiscal.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    await prisma.enderecoFiscal.delete({ where: { id } });
  }

  async findDisponiveis() {
    const enderecos = await prisma.enderecoFiscal.findMany({
      where: {
        status: 'DISPONIVEL'
      }
    });
    
    return enderecos.filter(e => e.capacidadeAtual < e.capacidadeMaxima);
  }
}