# 🚀 GUIA DE DEPLOY RÁPIDO - 8 HORAS

## ⏱️ CRONOGRAMA

### Hora 1-2: Segurança (CRÍTICO)
### Hora 3-4: Configuração
### Hora 5-6: Docker
### Hora 7-8: Deploy

---

## 🔴 HORA 1-2: SEGURANÇA (OBRIGATÓRIO)

### 1. Gerar JWT Secret Forte (5 min)
```bash
cd backend
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
# Copie o resultado e cole no .env
```

### 2. Configurar CORS (10 min)
```typescript
// backend/src/server.ts
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3076',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
}));
```

### 3. Adicionar Rate Limiting (15 min)
```bash
cd backend
npm install express-rate-limit
```

```typescript
// backend/src/server.ts
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // 100 requisições por IP
});

app.use('/api/', limiter);
```

### 4. Health Check (10 min)
```typescript
// backend/src/server.ts
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

### 5. Remover .env do Git (5 min)
```bash
git rm --cached backend/.env
git commit -m "Remove .env from git"
```

### 6. Atualizar .env (10 min)
```bash
# Edite backend/.env com valores seguros
JWT_SECRET="[cole o secret gerado]"
FRONTEND_URL="http://localhost:3076"
```

---

## 🟡 HORA 3-4: CONFIGURAÇÃO

### 1. Configurar Variáveis de Ambiente (20 min)

**backend/.env.production:**
```env
DATABASE_URL="postgresql://user:pass@host:5432/db"
JWT_SECRET="[seu-secret-forte]"
NODE_ENV="production"
PORT=3001
FRONTEND_URL="https://seu-dominio.com"
```

### 2. Atualizar package.json (10 min)

**backend/package.json:**
```json
{
  "scripts": {
    "start": "node dist/server.js",
    "build": "tsc",
    "postinstall": "prisma generate",
    "migrate:deploy": "prisma migrate deploy"
  }
}
```

### 3. Criar Script de Seed (20 min)

**backend/src/scripts/seed.ts:**
```typescript
import { prisma } from '../config/database';
import { hashPassword } from '../helpers/auth';

async function seed() {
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

  console.log('✅ Seed completo:', admin);
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

### 4. Configurar Frontend API URL (10 min)

**frontend/.env.production:**
```env
VITE_API_URL=https://api.seu-dominio.com
```

**frontend/src/api/config.ts:**
```typescript
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
});
```

---

## 🐳 HORA 5-6: DOCKER

### 1. Testar Build Backend (20 min)
```bash
cd backend
npm run build
node dist/server.js
# Deve iniciar sem erros
```

### 2. Testar Build Frontend (20 min)
```bash
cd frontend
npm run build
npm run preview
# Acesse http://localhost:4173
```

### 3. Testar Docker Backend (30 min)
```bash
cd backend
docker build -t sef-backend .
docker run -p 3001:3001 --env-file .env sef-backend
```

### 4. Testar Docker Frontend (20 min)
```bash
cd frontend
docker build -t sef-frontend .
docker run -p 80:80 sef-frontend
```

### 5. Docker Compose Produção (10 min)

**docker-compose.prod.yml:**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: ${DB_NAME}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: always

  backend:
    build: ./backend
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/${DB_NAME}
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
      FRONTEND_URL: ${FRONTEND_URL}
    depends_on:
      - postgres
    restart: always

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: always

volumes:
  postgres_data:
```

---

## 🚀 HORA 7-8: DEPLOY

### Opção A: Render.com (Recomendado)

#### 1. Criar Conta (5 min)
- Acesse render.com
- Conecte GitHub

#### 2. Deploy PostgreSQL (10 min)
- New → PostgreSQL
- Nome: sef-db
- Copie DATABASE_URL

#### 3. Deploy Backend (15 min)
- New → Web Service
- Repositório: seu-repo
- Root Directory: backend
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Environment Variables:
  - DATABASE_URL: [cole do passo 2]
  - JWT_SECRET: [seu secret]
  - NODE_ENV: production
  - FRONTEND_URL: [será criado no próximo passo]

#### 4. Deploy Frontend (15 min)
- New → Static Site
- Repositório: seu-repo
- Root Directory: frontend
- Build Command: `npm install && npm run build`
- Publish Directory: dist
- Environment Variables:
  - VITE_API_URL: [URL do backend do passo 3]

#### 5. Atualizar CORS (5 min)
- Volte no backend
- Adicione FRONTEND_URL com URL do frontend

#### 6. Executar Migrations (10 min)
```bash
# No Render Shell do backend
npx prisma migrate deploy
npx tsx src/scripts/seed.ts
```

---

### Opção B: DigitalOcean (Alternativa)

#### 1. Criar Droplet (10 min)
- Ubuntu 22.04
- 2GB RAM ($12/mês)
- Adicionar SSH key

#### 2. Configurar Servidor (20 min)
```bash
# SSH no servidor
ssh root@seu-ip

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Instalar Docker Compose
apt install docker-compose -y

# Clonar repositório
git clone seu-repo
cd SEF
```

#### 3. Configurar Variáveis (10 min)
```bash
# Criar .env
nano .env
# Cole as variáveis necessárias
```

#### 4. Deploy (10 min)
```bash
docker-compose -f docker-compose.prod.yml up -d
```

#### 5. Configurar Nginx (10 min)
```bash
apt install nginx -y
# Configurar proxy reverso
```

---

## ✅ CHECKLIST FINAL

### Antes de Deploy:
- [ ] JWT_SECRET forte configurado
- [ ] CORS configurado com domínio correto
- [ ] .env removido do Git
- [ ] .env.example criado
- [ ] Health check funcionando
- [ ] Rate limiting implementado
- [ ] Build testado localmente
- [ ] Docker testado localmente

### Após Deploy:
- [ ] Aplicação acessível
- [ ] Login funcionando
- [ ] CRUD funcionando
- [ ] PDFs gerando
- [ ] Banco conectado
- [ ] Migrations executadas
- [ ] Admin criado
- [ ] HTTPS configurado
- [ ] Monitoramento ativo

---

## 🆘 TROUBLESHOOTING

### Erro: "Cannot connect to database"
```bash
# Verifique DATABASE_URL
echo $DATABASE_URL
# Teste conexão
psql $DATABASE_URL
```

### Erro: "JWT malformed"
```bash
# Verifique JWT_SECRET
echo $JWT_SECRET
# Deve ter 64+ caracteres
```

### Erro: "CORS blocked"
```bash
# Verifique FRONTEND_URL no backend
# Verifique VITE_API_URL no frontend
```

### Erro: "Puppeteer timeout"
```bash
# Opção 1: Aumentar timeout
# Opção 2: Usar serviço externo
# Opção 3: Aumentar memória do servidor
```

---

## 📊 CUSTOS ESTIMADOS

### Render.com:
- PostgreSQL: $7/mês
- Backend: $7/mês
- Frontend: Grátis
- **Total: $14/mês**

### DigitalOcean:
- Droplet 2GB: $12/mês
- Backup: $2/mês
- **Total: $14/mês**

### AWS (Completo):
- RDS: $15/mês
- ECS: $30/mês
- S3 + CloudFront: $5/mês
- **Total: $50/mês**

---

## 🎯 PRÓXIMOS PASSOS PÓS-DEPLOY

### Semana 1:
- [ ] Configurar domínio customizado
- [ ] Configurar SSL/HTTPS
- [ ] Configurar backup automático
- [ ] Adicionar monitoramento (UptimeRobot)

### Semana 2:
- [ ] Configurar error tracking (Sentry)
- [ ] Implementar logs estruturados
- [ ] Configurar CI/CD
- [ ] Testes de carga

### Mês 1:
- [ ] Configurar CDN
- [ ] Implementar cache (Redis)
- [ ] Configurar email (SendGrid)
- [ ] Documentar API (Swagger)

---

## 📞 SUPORTE

Se encontrar problemas:
1. Verifique logs: `docker logs container-name`
2. Teste health check: `curl https://api.seu-dominio.com/health`
3. Verifique variáveis: `printenv | grep DATABASE`
4. Consulte documentação da plataforma

**Boa sorte com o deploy! 🚀**
