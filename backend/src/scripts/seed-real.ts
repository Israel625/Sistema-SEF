import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed com dados reais...');

  // Limpar dados existentes
  await prisma.fatura.deleteMany();
  await prisma.correspondencia.deleteMany();
  await prisma.contrato.deleteMany();
  await prisma.enderecoFiscal.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.user.deleteMany();

  // 1. Criar usuário admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@sef.com.br',
      senha: await bcrypt.hash('admin123', 10),
      nome: 'Administrador SEF',
      tipo: 'ADMIN'
    }
  });

  // 2. Criar endereços fiscais disponíveis
  const endereco1 = await prisma.enderecoFiscal.create({
    data: {
      logradouro: 'Avenida Paulista',
      numero: '1578',
      complemento: 'Conjunto 1205',
      bairro: 'Bela Vista',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '01310-200',
      capacidadeMaxima: 10,
      valorMensal: 350.00,
      status: 'DISPONIVEL',
      fotos: [],
      documentos: []
    }
  });

  const endereco2 = await prisma.enderecoFiscal.create({
    data: {
      logradouro: 'Rua da Consolação',
      numero: '3811',
      complemento: 'Sala 502',
      bairro: 'Consolação',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '01416-001',
      capacidadeMaxima: 5,
      valorMensal: 280.00,
      status: 'DISPONIVEL',
      fotos: [],
      documentos: []
    }
  });

  const endereco3 = await prisma.enderecoFiscal.create({
    data: {
      logradouro: 'Avenida Brigadeiro Faria Lima',
      numero: '3477',
      complemento: 'Torre A - Sala 1801',
      bairro: 'Itaim Bibi',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '04538-133',
      capacidadeMaxima: 15,
      valorMensal: 450.00,
      status: 'DISPONIVEL',
      fotos: [],
      documentos: []
    }
  });

  // 3. Criar clientes reais
  const cliente1 = await prisma.cliente.create({
    data: {
      razaoSocial: 'Tech Solutions Ltda',
      nomeFantasia: 'TechSol',
      cnpj: '12.345.678/0001-90',
      inscricaoEstadual: '123.456.789.012',
      representanteLegal: {
        nome: 'Carlos Eduardo Silva',
        cpf: '123.456.789-00',
        email: 'carlos@techsol.com.br'
      },
      contatos: {
        email: 'contato@techsol.com.br',
        telefone: '(11) 3456-7890',
        celular: '(11) 98765-4321'
      },
      documentos: [],
      status: 'ATIVO'
    }
  });

  const cliente2 = await prisma.cliente.create({
    data: {
      razaoSocial: 'Inovação Digital EIRELI',
      nomeFantasia: 'InovaDigital',
      cnpj: '23.456.789/0001-01',
      inscricaoEstadual: '234.567.890.123',
      representanteLegal: {
        nome: 'Marina Santos Oliveira',
        cpf: '234.567.890-11',
        email: 'marina@inovadigital.com.br'
      },
      contatos: {
        email: 'contato@inovadigital.com.br',
        telefone: '(11) 2345-6789',
        celular: '(11) 97654-3210'
      },
      documentos: [],
      status: 'ATIVO'
    }
  });

  const cliente3 = await prisma.cliente.create({
    data: {
      razaoSocial: 'Consultoria Empresarial ME',
      nomeFantasia: 'ConsultEmp',
      cnpj: '34.567.890/0001-12',
      inscricaoEstadual: '345.678.901.234',
      representanteLegal: {
        nome: 'Roberto Almeida Costa',
        cpf: '345.678.901-22',
        email: 'roberto@consultemp.com.br'
      },
      contatos: {
        email: 'contato@consultemp.com.br',
        telefone: '(11) 3234-5678',
        celular: '(11) 96543-2109'
      },
      documentos: [],
      status: 'ATIVO'
    }
  });

  const cliente4 = await prisma.cliente.create({
    data: {
      razaoSocial: 'StartUp Ventures Ltda',
      nomeFantasia: 'StartVentures',
      cnpj: '45.678.901/0001-23',
      representanteLegal: {
        nome: 'Ana Paula Ferreira',
        cpf: '456.789.012-33',
        email: 'ana@startventures.com.br'
      },
      contatos: {
        email: 'contato@startventures.com.br',
        telefone: '(11) 4123-4567',
        celular: '(11) 95432-1098'
      },
      documentos: [],
      status: 'PENDENTE'
    }
  });

  // 4. Criar contratos
  const hoje = new Date();
  const mesPassado = new Date(hoje);
  mesPassado.setMonth(mesPassado.getMonth() - 1);

  const contrato1 = await prisma.contrato.create({
    data: {
      numeroContrato: 'CONT-2025-0001',
      clienteId: cliente1.id,
      enderecoId: endereco1.id,
      dataInicio: mesPassado,
      dataFim: new Date(mesPassado.getFullYear() + 1, mesPassado.getMonth(), mesPassado.getDate()),
      valorMensal: 350.00,
      plano: 'MENSAL',
      status: 'ATIVO',
      renovacaoAutomatica: true
    }
  });

  const contrato2 = await prisma.contrato.create({
    data: {
      numeroContrato: 'CONT-2025-0002',
      clienteId: cliente2.id,
      enderecoId: endereco2.id,
      dataInicio: mesPassado,
      dataFim: new Date(mesPassado.getFullYear() + 1, mesPassado.getMonth(), mesPassado.getDate()),
      valorMensal: 280.00,
      plano: 'ANUAL',
      status: 'ATIVO',
      renovacaoAutomatica: true
    }
  });

  const contrato3 = await prisma.contrato.create({
    data: {
      numeroContrato: 'CONT-2025-0003',
      clienteId: cliente3.id,
      enderecoId: endereco3.id,
      dataInicio: hoje,
      dataFim: new Date(hoje.getFullYear() + 1, hoje.getMonth(), hoje.getDate()),
      valorMensal: 450.00,
      plano: 'MENSAL',
      status: 'ATIVO',
      renovacaoAutomatica: false
    }
  });

  // 5. Criar faturas
  const fatura1 = await prisma.fatura.create({
    data: {
      contratoId: contrato1.id,
      numero: 'FAT-202501-0001',
      valor: 350.00,
      vencimento: new Date(2025, 0, 10),
      status: 'PAGA',
      dataPagamento: new Date(2025, 0, 8),
      descricao: 'Mensalidade Janeiro/2025'
    }
  });

  const fatura2 = await prisma.fatura.create({
    data: {
      contratoId: contrato1.id,
      numero: 'FAT-202502-0002',
      valor: 350.00,
      vencimento: new Date(2025, 1, 10),
      status: 'PENDENTE',
      descricao: 'Mensalidade Fevereiro/2025'
    }
  });

  const fatura3 = await prisma.fatura.create({
    data: {
      contratoId: contrato2.id,
      numero: 'FAT-202501-0003',
      valor: 280.00,
      vencimento: new Date(2025, 0, 15),
      status: 'PAGA',
      dataPagamento: new Date(2025, 0, 14),
      descricao: 'Mensalidade Janeiro/2025'
    }
  });

  const fatura4 = await prisma.fatura.create({
    data: {
      contratoId: contrato2.id,
      numero: 'FAT-202502-0004',
      valor: 280.00,
      vencimento: new Date(2025, 1, 15),
      status: 'VENCIDA',
      descricao: 'Mensalidade Fevereiro/2025'
    }
  });

  const fatura5 = await prisma.fatura.create({
    data: {
      contratoId: contrato3.id,
      numero: 'FAT-202502-0005',
      valor: 450.00,
      vencimento: new Date(2025, 1, 5),
      status: 'PENDENTE',
      descricao: 'Mensalidade Fevereiro/2025'
    }
  });

  // 6. Criar correspondências
  await prisma.correspondencia.create({
    data: {
      contratoId: contrato1.id,
      remetente: 'Receita Federal do Brasil',
      destinatario: 'Tech Solutions Ltda',
      tipoDocumento: 'Notificação Fiscal',
      dataRecebimento: new Date(2025, 0, 15),
      retirada: true,
      dataRetirada: new Date(2025, 0, 16),
      observacoes: 'Entregue ao representante legal',
      fotos: []
    }
  });

  await prisma.correspondencia.create({
    data: {
      contratoId: contrato1.id,
      remetente: 'Banco Santander',
      destinatario: 'Tech Solutions Ltda',
      tipoDocumento: 'Extrato Bancário',
      dataRecebimento: new Date(2025, 1, 1),
      observacoes: 'Extrato bancário mensal',
      fotos: []
    }
  });

  await prisma.correspondencia.create({
    data: {
      contratoId: contrato2.id,
      remetente: 'Junta Comercial SP',
      destinatario: 'Inovação Digital EIRELI',
      tipoDocumento: 'Certidão',
      dataRecebimento: new Date(2025, 0, 20),
      retirada: true,
      dataRetirada: new Date(2025, 0, 22),
      observacoes: 'Certidão simplificada',
      fotos: []
    }
  });

  await prisma.correspondencia.create({
    data: {
      contratoId: contrato3.id,
      remetente: 'Prefeitura de São Paulo',
      destinatario: 'Consultoria Empresarial ME',
      tipoDocumento: 'Notificação ISS',
      dataRecebimento: new Date(2025, 1, 5),
      observacoes: 'URGENTE',
      fotos: []
    }
  });

  console.log('✅ Seed concluído com sucesso!');
  console.log('\n📊 Dados criados:');
  console.log(`- 1 usuário admin (admin@sef.com.br / admin123)`);
  console.log(`- 3 endereços fiscais disponíveis`);
  console.log(`- 4 clientes (3 ativos, 1 pendente)`);
  console.log(`- 3 contratos ativos`);
  console.log(`- 5 faturas (2 pagas, 2 pendentes, 1 vencida)`);
  console.log(`- 4 correspondências (2 entregues, 2 aguardando)`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
