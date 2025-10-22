# 📋 Sistema de Endereços Fiscais (SEF)

Sistema web para gestão de endereços fiscais, permitindo que empresas contratem espaços comerciais para registro de CNPJ.

## 🏗️ Estrutura do Projeto

```
SEF/
├── frontend/          # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── @types/    # Tipos por endpoints
│   │   ├── api/       # Requisições HTTP
│   │   ├── components/# Componentes reutilizáveis
│   │   ├── pages/     # Páginas da aplicação
│   │   ├── hooks/     # Hooks customizados
│   │   ├── utils/     # Funções utilitárias
│   │   └── validators/# Validações Zod
│   └── ...
├── backend/           # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── @types/    # Tipos por endpoints
│   │   ├── controllers/# Controladores
│   │   ├── models/    # Serviços e modelos
│   │   ├── routes/    # Rotas da API
│   │   ├── validators/# Validações
│   │   └── middlewares/# Middlewares
│   └── ...
└── README.md
```

## 🚀 Como Executar

### Instalação
```bash
npm run install:all
```

### Desenvolvimento
```bash
# Backend (porta 3001)
npm run dev:backend

# Frontend (porta 3000)
npm run dev:frontend
```

## 📱 Funcionalidades Principais

- ✅ Gestão de Clientes
- ✅ Gestão de Endereços Fiscais
- ✅ Contratos e Assinaturas Digitais
- ✅ Correspondências
- ✅ Gestão Financeira
- ✅ Portal do Cliente
- ✅ Dashboard Administrativo

## 🛠️ Tecnologias

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS
- Zustand (Estado)
- React Hook Form + Zod
- Axios

**Backend:**
- Node.js + Express
- TypeScript
- Zod (Validação)
- JWT (Autenticação)

## 📊 Status do Projeto

🟢 **Estrutura Base**: Completa
🟡 **Funcionalidades**: Em desenvolvimento
🔴 **Banco de Dados**: Pendente (Prisma + PostgreSQL)