import { Request, Response, NextFunction } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = {
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.url,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('user-agent')
    };
    
    // Log apenas erros e requisições suspeitas
    if (res.statusCode >= 400) {
      console.error('❌ Error:', JSON.stringify(log));
    } else if (duration > 5000) {
      console.warn('⚠️ Slow request:', JSON.stringify(log));
    }
  });
  
  next();
}

export function securityLogger(req: Request, res: Response, next: NextFunction) {
  // Log tentativas de login
  if (req.url.includes('/auth/login')) {
    console.log('🔐 Login attempt:', {
      timestamp: new Date().toISOString(),
      ip: req.ip,
      email: req.body?.email
    });
  }
  
  next();
}
