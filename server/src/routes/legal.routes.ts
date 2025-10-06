import express from 'express';
import type { RequestHandler } from 'express';
import { 
  getLegalInfoByCountry,
  getSafetyEquipmentLegality,
  getTransportationSafety,
  getEmbassyInfo
} from '../controllers/legal.controller';

const router = express.Router();

// The order of routes is important - more specific routes should come first
// GET safety equipment legality
router.get('/equipment/:countryName', getSafetyEquipmentLegality as RequestHandler);

// GET transportation safety
router.get('/transportation/:countryName', getTransportationSafety as RequestHandler);

// GET embassy information
router.get('/embassy/:countryName/:homeCountry', getEmbassyInfo as RequestHandler);

// GET legal info by country - generic route should come last
router.get('/:countryName', getLegalInfoByCountry as RequestHandler);

export default router;
