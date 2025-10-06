/**
 * Safety Services Routes
 * Routes for legal information, emergency services, and safety navigation
 */

import express from 'express';
import {
  getLegalInfoForCountry,
  getLegalRecommendationsForCountry,
  getCountriesWithLegalInfo,
  getEmergencyContactsForCountry,
  findEmergencyServices,
  calculateSafeRoute,
  calculateBayesianSafeRoute,
  getBayesianRiskAssessment
} from '../controllers/safetyServicesController';

const router = express.Router();

// Legal information routes
router.get('/legal/countries', getCountriesWithLegalInfo);
router.get('/legal/info/:country', getLegalInfoForCountry);
router.get('/legal/recommendations/:country', getLegalRecommendationsForCountry);
router.get('/emergency/contacts/:country', getEmergencyContactsForCountry);

// Emergency services routes
router.get('/emergency/services', findEmergencyServices);

// Safety navigation routes
router.post('/navigation/route', calculateSafeRoute);
router.post('/navigation/bayesian-route', calculateBayesianSafeRoute);
router.get('/risk-assessment/:locationId', getBayesianRiskAssessment);

export default router;
