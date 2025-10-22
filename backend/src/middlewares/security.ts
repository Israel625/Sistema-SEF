import { Request, Response, NextFunction } from 'express';

// Sanitizar inputs para prevenir XSS
export function sanitizeInput(req: Request, res: Response, next: NextFunction) {
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key].trim();
      }
    });
  }
  next();
}

// Validar Content-Type
export function validateContentType(req: Request, res: Response, next: NextFunction) {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    const contentLength = req.headers['content-length'];
    if (contentLength && parseInt(contentLength) > 0) {
      const contentType = req.headers['content-type'];
      if (!contentType || !contentType.includes('application/json')) {
        return res.status(400).json({ error: 'Content-Type deve ser application/json' });
      }
    }
  }
  next();
}

// Prevenir parameter pollution
export function preventParameterPollution(req: Request, res: Response, next: NextFunction) {
  for (const key in req.query) {
    if (Array.isArray(req.query[key])) {
      req.query[key] = (req.query[key] as string[])[0];
    }
  }
  next();
}
