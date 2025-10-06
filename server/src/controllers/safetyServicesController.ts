/**
 * Safety Services Controller
 * Handles requests for legal information, emergency services,
 * and safety navigation routes
 */

import { Request, Response } from 'express';
import { ILocation } from '../models/Location';
import { IUserReport } from '../models/UserReport';
import mongoose from 'mongoose';
import Location from '../models/Location';
import UserReport from '../models/UserReport';
import { 
  getLegalInformation, 
  getLegalRecommendations,
  getEmergencyContacts,
  getAllCountriesWithLegalInfo
} from '../utils/legalInformation';
import { 
  findNearbyEmergencyServices, 
  findSafeRouteToService,
  findBayesianSafeRoute,
  getNearestCity,
  generateSafetyRouteOptions,
  EmergencyServiceType
} from '../utils/safetyNavigation';
import { BayesianNetwork, createSafetyBayesianNetwork } from '../utils/bayesianNetwork';

/**
 * Get legal information for a country
 */
export const getLegalInfoForCountry = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country } = req.params;
    
    if (!country) {
      res.status(400).json({ 
        success: false, 
        error: 'Country parameter is required' 
      });
      return;
    }
    
    const legalInfo = getLegalInformation(country);
    
    if (!legalInfo) {
      res.status(404).json({ 
        success: false, 
        error: `No legal information available for ${country}` 
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: legalInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error retrieving legal information'
    });
  }
};

/**
 * Get legal recommendations for a country
 */
export const getLegalRecommendationsForCountry = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country } = req.params;
    
    if (!country) {
      res.status(400).json({ 
        success: false, 
        error: 'Country parameter is required' 
      });
      return;
    }
    
    const recommendations = getLegalRecommendations(country);
    
    res.status(200).json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error retrieving legal recommendations'
    });
  }
};

/**
 * Get all countries with legal information
 */
export const getCountriesWithLegalInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const countries = getAllCountriesWithLegalInfo();
    
    res.status(200).json({
      success: true,
      data: countries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error retrieving countries list'
    });
  }
};

/**
 * Get emergency contact information for a country
 */
export const getEmergencyContactsForCountry = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country } = req.params;
    
    if (!country) {
      res.status(400).json({ 
        success: false, 
        error: 'Country parameter is required' 
      });
      return;
    }
    
    const emergencyContacts = getEmergencyContacts(country);
    
    res.status(200).json({
      success: true,
      data: emergencyContacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error retrieving emergency contacts'
    });
  }
};

/**
 * Find nearby emergency services
 */
export const findEmergencyServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const { latitude, longitude, serviceType, maxDistance } = req.query;
    
    if (!latitude || !longitude) {
      res.status(400).json({ 
        success: false, 
        error: 'Latitude and longitude parameters are required' 
      });
      return;
    }
    
    const lat = parseFloat(latitude as string);
    const lon = parseFloat(longitude as string);
    const distance = maxDistance ? parseFloat(maxDistance as string) : 10;
    
    // Find nearest city
    const nearestCity = getNearestCity(lat, lon);
    
    // Find services
    const services = findNearbyEmergencyServices(
      lat,
      lon,
      serviceType as EmergencyServiceType,
      nearestCity,
      distance
    );
    
    res.status(200).json({
      success: true,
      data: {
        services,
        nearestCity
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error finding emergency services'
    });
  }
};

/**
 * Calculate safe route to emergency service
 */
export const calculateSafeRoute = async (req: Request, res: Response): Promise<void> => {
  try {
    const { startLat, startLon, endLat, endLon, prioritizeSafety } = req.body;
    
    if (!startLat || !startLon || !endLat || !endLon) {
      res.status(400).json({ 
        success: false, 
        error: 'Start and end coordinates are required' 
      });
      return;
    }
    
    // Get multiple route options
    const routes = generateSafetyRouteOptions(
      parseFloat(startLat),
      parseFloat(startLon),
      parseFloat(endLat),
      parseFloat(endLon)
    );
    
    if (!routes) {
      res.status(404).json({
        success: false,
        error: 'Could not generate routes between the specified locations'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: routes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error calculating safe route'
    });
  }
};

/**
 * Calculate safe route with Bayesian risk assessment
 */
export const calculateBayesianSafeRoute = async (req: Request, res: Response): Promise<void> => {
  try {
    const { startLat, startLon, endLat, endLon, locationId } = req.body;
    
    if (!startLat || !startLon || !endLat || !endLon || !locationId) {
      res.status(400).json({ 
        success: false, 
        error: 'Start coordinates, end coordinates, and locationId are required' 
      });
      return;
    }
    
    // Get location data
    const location = await Location.findById(locationId);
    if (!location) {
      res.status(404).json({ 
        success: false, 
        error: 'Location not found' 
      });
      return;
    }
    
    // Get recent reports for the location
    const reports = await UserReport.find({ 
      locationId: new mongoose.Types.ObjectId(locationId),
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
    }).sort({ createdAt: -1 }).limit(10);
    
    // Calculate route with Bayesian assessment
    const route = findBayesianSafeRoute(
      parseFloat(startLat),
      parseFloat(startLon),
      parseFloat(endLat),
      parseFloat(endLon),
      location,
      reports
    );
    
    if (!route) {
      res.status(404).json({
        success: false,
        error: 'Could not generate a safe route between the specified locations',
        riskAssessment: {
          location: location.name,
          timeBasedRisk: new Date().getHours() >= 20 || new Date().getHours() <= 5 ? 'high' : 'medium',
          recentReports: reports.length
        }
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: {
        route,
        riskAssessment: {
          location: location.name,
          timeBasedRisk: new Date().getHours() >= 20 || new Date().getHours() <= 5 ? 'high' : 'medium',
          recentReports: reports.length
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error calculating Bayesian safe route'
    });
  }
};

/**
 * Get Bayesian risk assessment for a location
 */
export const getBayesianRiskAssessment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { locationId } = req.params;
    
    if (!locationId) {
      res.status(400).json({ 
        success: false, 
        error: 'LocationId parameter is required' 
      });
      return;
    }
    
    // Get location data
    const location = await Location.findById(locationId);
    if (!location) {
      res.status(404).json({ 
        success: false, 
        error: 'Location not found' 
      });
      return;
    }
    
    // Get recent reports for the location
    const reports = await UserReport.find({ 
      locationId: new mongoose.Types.ObjectId(locationId),
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
    }).sort({ createdAt: -1 }).limit(20);
    
    // Initialize Bayesian network
    const bayesNet = createSafetyBayesianNetwork();
    
    // Get current hour for time-based risk
    const currentHour = new Date().getHours();
    
    // Prepare evidence from location data
    const evidence = bayesNet.prepareEvidenceFromLocation(location, currentHour);
    
    // Calculate risk distribution
    let riskDistribution = bayesNet.calculateRisk(evidence);
    
    // Update with recent reports if available
    if (reports.length > 0) {
      riskDistribution = bayesNet.updateWithReports(riskDistribution, reports);
    }
    
    // Get most probable risk level
    const mostProbableRisk = bayesNet.getMostProbableRisk(riskDistribution);
    
    // Calculate numerical score
    const riskScore = bayesNet.calculateRiskScore(riskDistribution);
    
    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        evidence,
        riskDistribution,
        mostProbableRisk,
        riskScore,
        recentReports: reports.length,
        timeOfDay: evidence.time_of_day
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server error calculating Bayesian risk assessment'
    });
  }
};
