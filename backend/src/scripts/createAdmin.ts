import { prisma } from '../config/database';
import { hashPassword } from '../helpers/auth';

async function createAdmin() {
  try {
    const hashedPassword = await hashPassword('admin123');
    
    const admin = await prisma.user.create({
      data: {
        email: 'admin@sef.com',
        senha: hashedPassword,
        nome: 'Administrador',
        tipo: 'ADMIN'
      }
    });

    console.log('✅ Admin criado com sucesso!');
    console.log('📧 Email: admin@sef.com');
    console.log('🔑 Senha: admin123');
    
  } catch (error) {
    console.error('❌ Erro ao criar admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();