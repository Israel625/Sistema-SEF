import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { clientesRoutes } from './routes/clientes';
import { enderecosRoutes } from './routes/enderecos';
import { contratosRoutes } from './routes/contratos';
import { correspondenciasRoutes } from './routes/correspondencias';
import { authRoutes } from './routes/auth';
import { financeiroRoutes } from './routes/financeiro';
import { errorHandler } from './middlewares/errorHandler';
import { sanitizeInput, validateContentType, preventParameterPollution } from './middlewares/security';
import { requestLogger, securityLogger } from './middlewares/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

// CORS configurado
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3076',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
}));

// Request timeout
app.use((req, res, next) => {
  req.setTimeout(30000); // 30 segundos
  res.setTimeout(30000);
  next();
});

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // 100 requisições por IP
  message: 'Muitas requisições deste IP, tente novamente em 15 minutos',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
app.use(requestLogger);
app.use(securityLogger);

// Security middlewares
app.use(sanitizeInput);
app.use(validateContentType);
app.use(preventParameterPollution);

// Health Check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.use('/api/clientes', clientesRoutes);
app.use('/api/enderecos', enderecosRoutes);
app.use('/api/contratos', contratosRoutes);
app.use('/api/correspondencias', correspondenciasRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/financeiro', financeiroRoutes);

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});