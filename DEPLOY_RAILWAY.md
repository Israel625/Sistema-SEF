# 🚂 Deploy no Railway - Sistema SEF

## 📋 Passo a Passo Completo

### 1️⃣ Preparar Repositório Git

```bash
cd /home/israel/Área\ de\ trabalho/PROJETOS/SEF

# Inicializar Git (se ainda não tiver)
git init

# Criar .gitignore
cat > .gitignore << 'EOF'
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
EOF

# Commit inicial
git add .
git commit -m "Initial commit - Sistema SEF"

# Criar repositório no GitHub
# Ir em: https://github.com/new
# Nome: sef-sistema
# Público ou Privado

# Conectar ao GitHub
git remote add origin https://github.com/SEU_USUARIO/sef-sistema.git
git branch -M main
git push -u origin main
```

### 2️⃣ Criar Conta no Railway

1. Acesse: https://railway.app
2. Clique em "Start a New Project"
3. Login com GitHub
4. Autorize o Railway

### 3️⃣ Deploy do Banco de Dados PostgreSQL

1. No Railway Dashboard, clique em **"+ New"**
2. Selecione **"Database" → "PostgreSQL"**
3. Aguarde a criação (1-2 minutos)
4. Clique no PostgreSQL criado
5. Vá em **"Variables"** e copie a **DATABASE_URL**
   - Formato: `postgresql://user:pass@host:port/database`

### 4️⃣ Deploy do Backend

1. No Railway Dashboard, clique em **"+ New"**
2. Selecione **"GitHub Repo"**
3. Escolha o repositório **sef-sistema**
4. Clique em **"Add variables"**
5. Adicione as variáveis:

```env
NODE_ENV=production
DATABASE_URL=[COLAR_URL_DO_POSTGRES]
JWT_SECRET=[GERAR_ABAIXO]
FRONTEND_URL=https://seu-frontend.up.railway.app
PORT=3001
```

6. Gerar JWT_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

7. Em **"Settings"**:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npx prisma migrate deploy && npm start`

8. Clique em **"Deploy"**

9. Após deploy, vá em **"Settings" → "Networking"**
   - Clique em **"Generate Domain"**
   - Copie a URL (ex: `https://sef-backend.up.railway.app`)

### 5️⃣ Executar Migrations e Seed

1. No Railway, clique no serviço **Backend**
2. Vá em **"Settings" → "Variables"**
3. Adicione temporariamente:
```env
RUN_SEED=true
```

4. Ou execute manualmente via Railway CLI:
```bash
# Instalar Railway CLI
npm i -g @railway/cli

# Login
railway login

# Conectar ao projeto
railway link

# Executar migrations
railway run npx prisma migrate deploy

# Executar seed
railway run npm run db:seed:real
```

### 6️⃣ Deploy do Frontend

1. No Railway Dashboard, clique em **"+ New"**
2. Selecione **"GitHub Repo"**
3. Escolha o repositório **sef-sistema** novamente
4. Clique em **"Add variables"**:

```env
VITE_API_URL=https://sef-backend.up.railway.app/api
```

5. Em **"Settings"**:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run preview`

6. Clique em **"Deploy"**

7. Após deploy, vá em **"Settings" → "Networking"**
   - Clique em **"Generate Domain"**
   - Copie a URL (ex: `https://sef-frontend.up.railway.app`)

### 7️⃣ Atualizar CORS no Backend

1. Volte no serviço **Backend**
2. Vá em **"Variables"**
3. Atualize **FRONTEND_URL** com a URL real do frontend:
```env
FRONTEND_URL=https://sef-frontend.up.railway.app
```

4. Salve e aguarde redeploy automático

### 8️⃣ Testar Sistema

1. Acesse: `https://sef-frontend.up.railway.app`
2. Login:
   - Email: `admin@sef.com.br`
   - Senha: `admin123`
3. Teste todas funcionalidades

## 🔧 Configurações Adicionais

### Domínio Personalizado

1. No Railway, clique no serviço (Backend ou Frontend)
2. Vá em **"Settings" → "Networking"**
3. Em **"Custom Domain"**, adicione seu domínio
4. Configure DNS:
   - Tipo: `CNAME`
   - Nome: `api` (backend) ou `app` (frontend)
   - Valor: `[seu-projeto].up.railway.app`

### Monitoramento

1. No Railway Dashboard
2. Clique no serviço
3. Vá em **"Observability"**
4. Veja logs, métricas e uso de recursos

### Backup Automático

1. Clique no PostgreSQL
2. Vá em **"Settings"**
3. Ative **"Automated Backups"**

## 💰 Custos Estimados

- **Plano Hobby**: $5/mês
  - 500 horas de execução
  - 100GB de tráfego
  - Ideal para MVP

- **Plano Pro**: $20/mês
  - Execução ilimitada
  - 1TB de tráfego
  - Suporte prioritário

## 🐛 Troubleshooting

### Erro: "Build failed"
```bash
# Verificar logs no Railway
# Comum: falta de dependências

# Solução: Adicionar em package.json
"engines": {
  "node": "18.x",
  "npm": "9.x"
}
```

### Erro: "Cannot connect to database"
```bash
# Verificar DATABASE_URL
# Deve estar no formato correto
# Testar conexão localmente primeiro
```

### Erro: "CORS blocked"
```bash
# Verificar FRONTEND_URL no backend
# Deve ser a URL exata do Railway (com https://)
# Sem barra no final
```

### Erro: "Migrations failed"
```bash
# Executar manualmente via Railway CLI
railway run npx prisma migrate deploy
railway run npx prisma db push
```

## 📊 Checklist Final

- [ ] Repositório no GitHub
- [ ] PostgreSQL criado no Railway
- [ ] Backend deployado
- [ ] Frontend deployado
- [ ] Variáveis de ambiente configuradas
- [ ] Migrations executadas
- [ ] Seed executado
- [ ] CORS configurado
- [ ] Login funcionando
- [ ] Todas funcionalidades testadas
- [ ] Domínio personalizado (opcional)
- [ ] Backup automático ativado

## 🚀 Comandos Úteis Railway CLI

```bash
# Ver logs em tempo real
railway logs

# Executar comando no servidor
railway run [comando]

# Abrir shell no servidor
railway shell

# Ver variáveis
railway variables

# Status do projeto
railway status
```

## 📞 Suporte

- **Documentação Railway**: https://docs.railway.app
- **Discord Railway**: https://discord.gg/railway
- **Status**: https://status.railway.app

---

## ⚡ Resumo Rápido

1. **GitHub**: Criar repo e fazer push
2. **Railway**: Criar PostgreSQL
3. **Railway**: Deploy backend (root: backend)
4. **Railway**: Deploy frontend (root: frontend)
5. **Configurar**: Variáveis de ambiente
6. **Testar**: Login e funcionalidades
7. **Pronto!** 🎉

**Tempo estimado: 30-45 minutos**
