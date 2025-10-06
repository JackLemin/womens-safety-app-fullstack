import { Request, Response } from 'express';
import Location, { ILocation } from '../models/Location';
import { calculateDangerScore, generateTimeRiskData } from '../utils/safetyCalculations';

// Get all locations with pagination
export const getAllLocations = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const locations = await Location.find()
      .sort({ safetyIndex: -1 }) // Sort by safety index (most dangerous first)
      .skip(skip)
      .limit(limit);

    const total = await Location.countDocuments();

    res.status(200).json({
      success: true,
      count: locations.length,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
      data: locations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get location by ID
export const getLocationById = async (req: Request, res: Response) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    res.status(200).json({
      success: true,
      data: location,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get locations by country
export const getLocationsByCountry = async (req: Request, res: Response) => {
  try {
    const locations = await Location.find({ country: req.params.countryName });
    
    res.status(200).json({
      success: true,
      count: locations.length,
      data: locations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Search locations by name, country, or region
export const searchLocations = async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a search query',
      });
    }

    const locations = await Location.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { country: { $regex: query, $options: 'i' } },
        { region: { $regex: query, $options: 'i' } },
      ],
    }).limit(10);

    res.status(200).json({
      success: true,
      count: locations.length,
      data: locations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Calculate safety score for a location
export const calculateSafetyScore = async (req: Request, res: Response) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    // Calculate safety score using algorithm from utils
    const { score, factors } = calculateDangerScore(location);
    
    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        safety_score: score.toFixed(1),
        risk_level: score < 3.5 ? 'LOW RISK' : score < 7 ? 'MEDIUM RISK' : 'HIGH RISK',
        factors,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get time-based risks for a location
export const getTimeBasedRisks = async (req: Request, res: Response) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    // Generate time-based risk data using algorithm from utils
    const timeRiskData = generateTimeRiskData(location);
    
    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        time_risks: timeRiskData,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};
