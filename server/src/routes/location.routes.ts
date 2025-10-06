import express from 'express';
import type { RequestHandler } from 'express';
import { 
  getAllLocations,
  getLocationById,
  getLocationsByCountry,
  searchLocations,
  calculateSafetyScore,
  getTimeBasedRisks 
} from '../controllers/location.controller';

const router = express.Router();

// GET all locations
router.get('/', getAllLocations as RequestHandler);

// GET locations by country - this needs to come before /:id routes to avoid conflicts
router.get('/country/:countryName', getLocationsByCountry as RequestHandler);

// POST search locations
router.post('/search', searchLocations as RequestHandler);

// GET location by ID
router.get('/:id', getLocationById as RequestHandler);

// GET safety score for location
router.get('/:id/safety', calculateSafetyScore as RequestHandler);

// GET time-based risks for location
router.get('/:id/time-risks', getTimeBasedRisks as RequestHandler);

export default router;
