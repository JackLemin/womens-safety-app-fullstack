import express from 'express';
import type { RequestHandler } from 'express';
import { 
  submitUserReport,
  getUserReports,
  getSafetyItems,
  getSafetyTips,
  getEmergencyInfo,
  getTimeRiskAnalysis
} from '../controllers/safety.controller';

const router = express.Router();

// POST submit user report
router.post('/reports', submitUserReport as RequestHandler);

// GET user reports for location
router.get('/reports/:locationId', getUserReports as RequestHandler);

// GET recommended safety items
router.get('/items/:locationId', getSafetyItems as RequestHandler);

// GET safety tips for location
router.get('/tips/:locationId', getSafetyTips as RequestHandler);

// GET emergency information
router.get('/emergency/:countryName', getEmergencyInfo as RequestHandler);

// POST time-based risk analysis
router.post('/time-analysis/:locationId', getTimeRiskAnalysis as RequestHandler);

export default router;
