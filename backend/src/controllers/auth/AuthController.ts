import { Request, Response } from 'express';
import { AuthService } from '../../models/auth/AuthService';

export class AuthController {
  private authService = new AuthService();

  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;
      const result = await this.authService.login(email, senha);
      res.json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  async register(req: Request, res: Response) {
    try {
      const user = await this.authService.register(req.body);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async me(req: any, res: Response) {
    res.json(req.user);
  }
}