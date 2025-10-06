// Global type declarations for the entire application

// For route modules
declare module "*.routes" {
  import { Router } from 'express';
  const router: Router;
  export default router;
}

// For controller modules
declare module "*.controller" {
  import { Request, Response } from 'express';
  export function getAllMethods(req: Request, res: Response): Promise<void>;
}
