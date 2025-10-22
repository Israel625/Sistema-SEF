import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Criar endereço fiscal
  const endereco = await prisma.enderecoFiscal.create({
    data: {
      logradouro: 'Rua das Flores',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '01234-567',
      capacidadeMaxima: 10,
      valorMensal: 150.00
    }
  });

  // Criar cliente
  const cliente = await prisma.cliente.create({
    data: {
      razaoSocial: 'Empresa Teste LTDA',
      cnpj: '12.345.678/0001-90',
      representanteLegal: {
        nome: 'João Silva',
        cpf: '123.456.789-00',
        email: 'joao@teste.com'
      },
      contatos: {
        telefone: '(11) 99999-9999',
        email: 'contato@teste.com'
      },
      status: 'ATIVO'
    }
  });

  // Criar contrato
  const contrato = await prisma.contrato.create({
    data: {
      numeroContrato: 'SEF-2024-0001',
      dataInicio: new Date(),
      dataFim: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 ano
      valorMensal: 150.00,
      plano: 'MENSAL',
      status: 'ATIVO',
      clienteId: cliente.id,
      enderecoId: endereco.id
    }
  });

  console.log('✅ Dados de teste criados:', { endereco, cliente, contrato });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });