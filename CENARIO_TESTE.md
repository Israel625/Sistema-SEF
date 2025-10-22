# 🧪 Cenário de Teste - Sistema SEF

## 📋 Situação Simulada

Você é o administrador da **SEF - Sistema de Endereços Fiscais**, uma empresa que oferece endereços comerciais para registro de CNPJ em São Paulo.

## 🏢 Dados do Sistema

### Endereços Disponíveis
1. **Av. Paulista, 1578 - Conj. 1205** (Bela Vista)
   - Capacidade: 10 empresas
   - Valor: R$ 350,00/mês

2. **Rua da Consolação, 3811 - Sala 502** (Consolação)
   - Capacidade: 5 empresas
   - Valor: R$ 280,00/mês

3. **Av. Brigadeiro Faria Lima, 3477 - Torre A** (Itaim Bibi)
   - Capacidade: 15 empresas
   - Valor: R$ 450,00/mês

### Clientes Cadastrados

#### 1. Tech Solutions Ltda (TechSol)
- **CNPJ**: 12.345.678/0001-90
- **Representante**: Carlos Eduardo Silva
- **Contato**: (11) 98765-4321 | contato@techsol.com.br
- **Status**: ✅ ATIVO
- **Endereço Fiscal**: Av. Paulista, 1578
- **Contrato**: Mensal | R$ 350,00 | Vence dia 10

#### 2. Inovação Digital EIRELI (InovaDigital)
- **CNPJ**: 23.456.789/0001-01
- **Representante**: Marina Santos Oliveira
- **Contato**: (11) 97654-3210 | contato@inovadigital.com.br
- **Status**: ✅ ATIVO
- **Endereço Fiscal**: Rua da Consolação, 3811
- **Contrato**: Anual | R$ 280,00 | Vence dia 15

#### 3. Consultoria Empresarial ME (ConsultEmp)
- **CNPJ**: 34.567.890/0001-12
- **Representante**: Roberto Almeida Costa
- **Contato**: (11) 96543-2109 | contato@consultemp.com.br
- **Status**: ✅ ATIVO
- **Endereço Fiscal**: Av. Faria Lima, 3477
- **Contrato**: Mensal | R$ 450,00 | Vence dia 5

#### 4. StartUp Ventures Ltda (StartVentures)
- **CNPJ**: 45.678.901/0001-23
- **Representante**: Ana Paula Ferreira
- **Contato**: (11) 95432-1098 | contato@startventures.com.br
- **Status**: ⏳ PENDENTE (aguardando aprovação)

## 💰 Situação Financeira

### Faturas Pagas (R$ 630,00)
- ✅ TechSol - Janeiro/2025 - R$ 350,00 (paga em 08/01)
- ✅ InovaDigital - Janeiro/2025 - R$ 280,00 (paga em 14/01)

### Faturas Pendentes (R$ 800,00)
- ⏳ TechSol - Fevereiro/2025 - R$ 350,00 (vence 10/02)
- ⏳ ConsultEmp - Fevereiro/2025 - R$ 450,00 (vence 05/02)

### Faturas Vencidas (R$ 280,00) ⚠️
- ❌ InovaDigital - Fevereiro/2025 - R$ 280,00 (venceu 15/02)

## 📬 Correspondências

### Aguardando Retirada
1. **TechSol** - Banco Santander (Carta) - Recebida em 01/02
2. **ConsultEmp** - Prefeitura SP (Notificação ISS) - Recebida em 05/02 🔴 URGENTE

### Já Entregues
1. **TechSol** - Receita Federal (Documento) - Entregue em 16/01
2. **InovaDigital** - Junta Comercial SP (Certidão) - Entregue em 22/01

## 🎯 Tarefas para Testar

### 1. Login e Dashboard
```
Email: admin@sef.com.br
Senha: admin123
```
- Verificar estatísticas no dashboard
- Analisar receita total e inadimplência

### 2. Gestão de Clientes
- ✅ Aprovar cadastro da StartUp Ventures
- 📝 Cadastrar novo cliente: "E-commerce Brasil Ltda"
- 📄 Gerar comprovante de endereço para TechSol

### 3. Gestão Financeira
- 💰 Marcar fatura da InovaDigital como paga
- 📊 Gerar faturas recorrentes do próximo mês
- 📈 Analisar relatório financeiro

### 4. Correspondências
- 📬 Registrar nova correspondência para ConsultEmp
- ✅ Marcar correspondência da Prefeitura como entregue
- 📧 Notificar cliente sobre correspondência urgente

### 5. Contratos
- 📄 Baixar PDF do contrato da TechSol
- 🔄 Renovar contrato da ConsultEmp
- ❌ Cancelar contrato (simular inadimplência)

### 6. Endereços Fiscais
- 🏢 Cadastrar novo endereço: "Rua Augusta, 2000"
- 📊 Verificar ocupação dos endereços
- 💵 Atualizar valor mensal

## 📊 Métricas Esperadas

### Dashboard Admin
- **Receita Total**: R$ 630,00
- **Receita do Mês**: R$ 630,00
- **Faturas Pendentes**: 2
- **Faturas Pagas**: 2
- **Inadimplência**: R$ 280,00
- **Clientes Ativos**: 3
- **Contratos Ativos**: 3
- **Correspondências Pendentes**: 2

### Alertas Importantes
- 🔴 1 fatura vencida (InovaDigital)
- 🟡 1 cliente pendente aprovação (StartVentures)
- 🟠 1 correspondência urgente (ConsultEmp)

## 🚀 Como Executar o Teste

### 1. Carregar Dados Reais
```bash
cd backend
npx ts-node src/scripts/seed-real.ts
```

### 2. Iniciar Sistema
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

### 3. Acessar Sistema
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Login: admin@sef.com.br / admin123

## 🎬 Fluxo de Teste Completo

1. **Login** → Verificar dashboard com métricas
2. **Financeiro** → Marcar fatura vencida como paga
3. **Correspondências** → Registrar nova correspondência
4. **Clientes** → Aprovar StartUp Ventures
5. **Contratos** → Criar contrato para StartVentures
6. **Endereços** → Verificar disponibilidade
7. **Financeiro** → Gerar faturas recorrentes
8. **Contratos** → Baixar PDF de contrato
9. **Dashboard** → Verificar métricas atualizadas

## 📝 Checklist de Funcionalidades

- [ ] Login e autenticação
- [ ] Dashboard com estatísticas
- [ ] CRUD de clientes
- [ ] CRUD de endereços
- [ ] CRUD de contratos
- [ ] Gestão de correspondências
- [ ] Gestão financeira (faturas)
- [ ] Geração de PDFs
- [ ] Notificações (Toast)
- [ ] Filtros e buscas
- [ ] Responsividade mobile
- [ ] Segurança (rate limit, sanitização)

## 🎯 Resultado Esperado

Ao final dos testes, você deve ter:
- ✅ 4 clientes ativos
- ✅ 4 contratos ativos
- ✅ Todas faturas vencidas regularizadas
- ✅ Correspondências entregues
- ✅ Faturas do próximo mês geradas
- ✅ PDFs de contratos baixados
- ✅ Sistema funcionando 100%
