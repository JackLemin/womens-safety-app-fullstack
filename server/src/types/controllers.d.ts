// Define module declarations for controller modules
declare module '../controllers/location.controller' {
  import { Request, Response } from 'express';
  
  export function getAllLocations(req: Request, res: Response): Promise<void>;
  export function getLocationById(req: Request, res: Response): Promise<void>;
  export function getLocationsByCountry(req: Request, res: Response): Promise<void>;
  export function searchLocations(req: Request, res: Response): Promise<void>;
  export function calculateSafetyScore(req: Request, res: Response): Promise<void>;
  export function getTimeBasedRisks(req: Request, res: Response): Promise<void>;
}

declare module '../controllers/safety.controller' {
  import { Request, Response } from 'express';
  
  export function getSafetyTips(req: Request, res: Response): Promise<void>;
  export function getEmergencyContacts(req: Request, res: Response): Promise<void>;
  export function reportIncident(req: Request, res: Response): Promise<void>;
}

declare module '../controllers/legal.controller' {
  import { Request, Response } from 'express';
  
  export function getLegalInfo(req: Request, res: Response): Promise<void>;
  export function getLegalInfoByCountry(req: Request, res: Response): Promise<void>;
}
