import { Request, Response } from 'express';
import axios from 'axios';

// Mock data to replace MongoDB collections
const mockLocations = [
  {
    _id: '1',
    name: 'Downtown',
    latitude: 40.7128,
    longitude: -74.0060,
    country: 'United States',
    safetyIndex: 6.5,
    timeOfDayRisk: 'med',
    lighting: 'avg',
    urbanRural: 'urban',
    userReports: 12
  },
  {
    _id: '2',
    name: 'Midtown',
    latitude: 40.7549,
    longitude: -73.9840,
    country: 'United States',
    safetyIndex: 7.8,
    timeOfDayRisk: 'low',
    lighting: 'good',
    urbanRural: 'urban',
    userReports: 5
  },
  {
    _id: '3',
    name: 'Suburban Area',
    latitude: 40.8224,
    longitude: -73.9496,
    country: 'United States',
    safetyIndex: 8.2,
    timeOfDayRisk: 'low',
    lighting: 'avg',
    urbanRural: 'suburban',
    userReports: 3
  }
];

const mockCountries = [
  {
    name: 'United States',
    emergencyNumber: '911',
    policeResponseTimeMin: 8,
    womensHelplines: ['1-800-799-7233'],
    localSafetyApps: ['SafeWalk', 'Circle of 6', 'bSafe'],
    personalAlarmLegal: 'yes',
    pepperSprayLegal: 'yes',
    stunGunLegal: 'restricted',
    defensiveKnifeLegal: 'restricted',
    safetyTips: [
      'Stay in well-lit areas at night',
      'Share your location with trusted contacts when traveling',
      'Be aware of your surroundings and limit distractions',
      'Trust your instincts if a situation feels unsafe',
      'Use rideshare services from trusted providers'
    ]
  },
  {
    name: 'United Kingdom',
    emergencyNumber: '999',
    policeResponseTimeMin: 10,
    womensHelplines: ['0808 2000 247'],
    localSafetyApps: ['Hollie Guard', 'SafeZone'],
    personalAlarmLegal: 'yes',
    pepperSprayLegal: 'no',
    stunGunLegal: 'no',
    defensiveKnifeLegal: 'no',
    safetyTips: [
      'Use licensed taxis or ride-hailing apps',
      'Stay in well-lit, populated areas',
      'Keep valuables out of sight',
      'Let someone know your plans when going out',
      'Be cautious when using ATMs at night'
    ]
  }
];

const mockUserReports = [
  {
    _id: '101',
    locationId: '1',
    reportType: 'incident',
    severity: 'medium',
    description: 'Suspicious person following pedestrians',
    incidentType: 'stalking',
    time: new Date('2025-05-10T21:30:00'),
    createdAt: new Date('2025-05-10T22:15:00')
  },
  {
    _id: '102',
    locationId: '1',
    reportType: 'hazard',
    severity: 'low',
    description: 'Poor lighting in alleyway',
    incidentType: 'infrastructure',
    time: new Date('2025-05-12T19:45:00'),
    createdAt: new Date('2025-05-12T20:00:00')
  }
];

// Helper function to get safety recommendations based on location
const getSafetyRecommendations = (location: any) => {
  const recommendations = [
    'Stay in well-lit areas, especially at night',
    'Share your location with trusted contacts when traveling',
    'Be aware of your surroundings and limit distractions',
    'Use the app\'s safe route navigation feature'
  ];

  if (location.safetyIndex < 7) {
    recommendations.push('Consider traveling with a companion, especially at night');
    recommendations.push('Avoid isolated areas, especially during late hours');
  }

  if (location.lighting === 'poor') {
    recommendations.push('Carry a small flashlight or use your phone\'s flashlight feature');
  }

  if (location.timeOfDayRisk === 'high') {
    recommendations.push('Plan your travel during daylight hours when possible');
  }

  return recommendations;
};

// Submit a new user report
export const submitUserReport = async (req: Request, res: Response) => {
  try {
    const { locationId, reportType, severity, description, incidentType, time } = req.body;

    // Check if the location exists
    const location = mockLocations.find(loc => loc._id === locationId);
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    // Create the new report
    const newReport = {
      _id: `${Date.now()}`, // Generate a simple ID
      locationId,
      reportType,
      severity,
      description,
      incidentType,
      time: time || new Date(),
      createdAt: new Date()
    };

    // Add to mock reports (in a real app, this would be saved to a database)
    mockUserReports.push(newReport);

    // Update location report count (in memory only for this example)
    const locationIndex = mockLocations.findIndex(loc => loc._id === locationId);
    if (locationIndex !== -1) {
      mockLocations[locationIndex].userReports += 1;
    }

    res.status(201).json({
      success: true,
      data: newReport,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get user reports for a specific location
export const getUserReports = async (req: Request, res: Response) => {
  try {
    // Filter reports by locationId
    const reports = mockUserReports
      .filter(report => report.locationId === req.params.locationId)
      // Sort by newest first
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      // Limit to 20 reports
      .slice(0, 20);

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get recommended safety items for a location
export const getSafetyItems = async (req: Request, res: Response) => {
  try {
    const location = mockLocations.find(loc => loc._id === req.params.locationId);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    // Get country data to determine legal items
    const country = mockCountries.find(c => c.name === location.country);
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country data not found',
      });
    }

    // Determine recommended safety items based on safety score and legality
    const safetyItems = [];
    
    // Always legal item
    safetyItems.push({
      name: 'Personal Alarm',
      legal: country.personalAlarmLegal,
      recommended: true
    });
    
    // Conditional items
    safetyItems.push({
      name: 'Pepper Spray',
      legal: country.pepperSprayLegal,
      recommended: location.safetyIndex > 5.0 && country.pepperSprayLegal !== 'no'
    });
    
    safetyItems.push({
      name: 'Stun Gun',
      legal: country.stunGunLegal,
      recommended: location.safetyIndex > 7.0 && country.stunGunLegal !== 'no'
    });
    
    safetyItems.push({
      name: 'Defensive Knife',
      legal: country.defensiveKnifeLegal,
      recommended: location.safetyIndex > 8.0 && country.defensiveKnifeLegal !== 'no'
    });
    
    safetyItems.push({
      name: 'Tracking App',
      legal: 'yes',
      recommended: location.safetyIndex > 4.0
    });
    
    safetyItems.push({
      name: 'Emergency SOS Button',
      legal: 'yes',
      recommended: true
    });

    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        safety_index: location.safetyIndex,
        recommended_items: safetyItems,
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

// Get safety tips for a location
export const getSafetyTips = async (req: Request, res: Response) => {
  try {
    const location = mockLocations.find(loc => loc._id === req.params.locationId);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    // Get country data for location-specific tips
    const country = mockCountries.find(c => c.name === location.country);
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country data not found',
      });
    }

    // Get safety tips from country or generate based on location data
    let safetyTips = country.safetyTips;
    
    if (!safetyTips || safetyTips.length === 0) {
      // Generate safety tips based on location safety index
      safetyTips = getSafetyRecommendations(location);
    }

    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        safety_tips: safetyTips,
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

// Get emergency information for a country
export const getEmergencyInfo = async (req: Request, res: Response) => {
  try {
    const country = mockCountries.find(c => c.name.toLowerCase() === req.params.countryName.toLowerCase());
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        country: country.name,
        emergency_number: country.emergencyNumber,
        police_response_time: country.policeResponseTimeMin,
        womens_helplines: country.womensHelplines,
        safety_apps: country.localSafetyApps,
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

// Get time-based risk analysis
export const getTimeRiskAnalysis = async (req: Request, res: Response) => {
  try {
    const location = mockLocations.find(loc => loc._id === req.params.locationId);
    
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found',
      });
    }

    const { timeRanges = [] } = req.body;
    
    // Generate hourly risk data (24 hour format)
    const hourlyRisks = [];
    
    // Base factors for this calculation
    const baseRisk = location.safetyIndex / 10; // normalize to 0-1
    const peakRiskTime = location.timeOfDayRisk === 'high' ? 1.5 : 
                          location.timeOfDayRisk === 'med' ? 1.3 : 1.1;
    const nightFactor = location.lighting === 'poor' ? 1.8 : 
                         location.lighting === 'avg' ? 1.4 : 1.2;
    const urbanFactor = location.urbanRural === 'urban' ? 1.0 : 
                         location.urbanRural === 'suburban' ? 0.8 : 0.6;
    
    // Generate hourly risk scores
    for (let hour = 0; hour < 24; hour++) {
      let hourRisk = baseRisk;
      
      // Late night hours (11 PM - 5 AM) have higher risk
      if (hour >= 23 || hour <= 5) {
        hourRisk *= nightFactor;
      }
      
      // Early evening (6 PM - 10 PM) has medium risk
      else if (hour >= 18 && hour <= 22) {
        hourRisk *= 1.2;
      }
      
      // Rush hours have slightly higher risk
      else if (hour === 8 || hour === 9 || hour === 17 || hour === 18) {
        hourRisk *= 1.1;
      }
      
      // Daylight hours (10 AM - 5 PM) have lower risk
      else {
        hourRisk *= 0.8;
      }
      
      // Apply urban factor
      hourRisk *= urbanFactor;
      
      // Cap at maximum of 10
      hourRisk = Math.min(hourRisk * 10, 10);
      
      hourlyRisks.push({
        hour,
        risk: parseFloat(hourRisk.toFixed(1))
      });
    }

    res.status(200).json({
      success: true,
      data: {
        location: location.name,
        base_risk: location.safetyIndex,
        hourly_risks: hourlyRisks,
        highest_risk_hours: hourlyRisks
          .sort((a, b) => b.risk - a.risk)
          .slice(0, 3)
          .map(item => item.hour),
        safest_hours: hourlyRisks
          .sort((a, b) => a.risk - b.risk)
          .slice(0, 3)
          .map(item => item.hour)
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
