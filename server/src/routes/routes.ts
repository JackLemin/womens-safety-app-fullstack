import express, { Request, Response } from 'express';
import { RouteService } from '../services/routeService';

const router = express.Router();

router.post('/routes', async (req: Request, res: Response) => {
  try {
    const { startAddress, destinationType } = req.body;
    
    if (!startAddress || !destinationType) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const routes = await RouteService.getRoutes(startAddress, destinationType);
    
    // Sort routes based on user preference
    const preference = req.query.preference as 'safest' | 'fastest' | 'balanced' || 'balanced';
    
    let sortedRoutes = [...routes];
    
    switch (preference) {
      case 'safest':
        sortedRoutes.sort((a, b) => b.overallSafetyScore - a.overallSafetyScore);
        break;
      case 'fastest':
        sortedRoutes.sort((a, b) => a.estimatedTime - b.estimatedTime);
        break;
      case 'balanced':
        sortedRoutes.sort((a, b) => {
          const aScore = (0.6 * a.overallSafetyScore) + (0.4 * (1 / a.estimatedTime));
          const bScore = (0.6 * b.overallSafetyScore) + (0.4 * (1 / b.estimatedTime));
          return bScore - aScore;
        });
        break;
    }

    res.json({ routes: sortedRoutes });
  } catch (error) {
    console.error('Error in routes endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch routes' });
  }
});

export default router;
