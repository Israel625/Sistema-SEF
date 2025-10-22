import { prisma } from '../config/database';
import { hashPassword } from '../helpers/auth';

async function seed() {
  console.log('🌱 Iniciando seed...');

  // Criar admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sef.com' },
    update: {},
    create: {
      email: 'admin@sef.com',
      senha: await hashPassword('Admin@123'),
      nome: 'Administrador',
      tipo: 'ADMIN'
    }
  });

  console.log('✅ Admin criado:', { id: admin.id, email: admin.email });

  // Criar endereço de exemplo
  const endereco = await prisma.enderecoFiscal.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      logradouro: 'Av. Paulista',
      numero: '1000',
      bairro: 'Bela Vista',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '01310-100',
      capacidadeMaxima: 50,
      valorMensal: 199.90,
      status: 'DISPONIVEL'
    }
  });

  console.log('✅ Endereço criado:', { id: endereco.id, logradouro: endereco.logradouro });
  console.log('🎉 Seed completo!');
}

seed()
  .catch((error) => {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
