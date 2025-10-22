import { prisma } from '../../config/database';
import { CreateClienteDTO } from '../../@types/clientes';

export class ClientesService {
  async findAll() {
    return prisma.cliente.findMany();
  }

  async findById(id: string) {
    return prisma.cliente.findUnique({ where: { id } });
  }

  async create(data: CreateClienteDTO) {
    return prisma.cliente.create({
      data: {
        ...data,
        representanteLegal: data.representanteLegal,
        contatos: data.contatos
      }
    });
  }

  async update(id: string, data: any) {
    return prisma.cliente.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    await prisma.cliente.delete({ where: { id } });
  }
}