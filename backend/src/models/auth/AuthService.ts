import { prisma } from '../../config/database';
import { hashPassword, comparePassword, generateToken } from '../../helpers/auth';

export class AuthService {
  async login(email: string, senha: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user || !await comparePassword(senha, user.senha)) {
      throw new Error('Credenciais inválidas');
    }

    const token = generateToken(user.id);
    
    return {
      user: {
        id: user.id,
        email: user.email,
        nome: user.nome,
        tipo: user.tipo,
        clienteId: user.clienteId
      },
      token
    };
  }

  async register(data: any) {
    const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
    
    if (existingUser) {
      throw new Error('Email já cadastrado');
    }

    const hashedPassword = await hashPassword(data.senha);
    
    return prisma.user.create({
      data: {
        ...data,
        senha: hashedPassword
      },
      select: {
        id: true,
        email: true,
        nome: true,
        tipo: true,
        clienteId: true,
        createdAt: true
      }
    });
  }
}