import { Request, Response } from 'express';
import Country from '../models/Country';

// Get all legal information for a country
export const getLegalInfoByCountry = async (req: Request, res: Response) => {
  try {
    const country = await Country.findOne({ name: req.params.countryName });
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
      });
    }

    res.status(200).json({
      success: true,
      data: country,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get safety equipment legality information
export const getSafetyEquipmentLegality = async (req: Request, res: Response) => {
  try {
    const country = await Country.findOne({ name: req.params.countryName });
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
      });
    }

    const legalityInfo = {
      country: country.name,
      pepper_spray: country.pepperSprayLegal,
      stun_gun: country.stunGunLegal,
      defensive_knife: country.defensiveKnifeLegal,
      personal_alarm: country.personalAlarmLegal,
      women_legal_protection_index: country.womenLegalProtectionIndex,
    };

    res.status(200).json({
      success: true,
      data: legalityInfo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get transportation safety information
export const getTransportationSafety = async (req: Request, res: Response) => {
  try {
    const country = await Country.findOne({ name: req.params.countryName });
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
      });
    }

    // Detailed transportation recommendations based on country data
    let taxiRecommendations = '';
    if (country.safeTaxiService === 'high') {
      taxiRecommendations = 'Taxis are generally safe. Use official taxi services available through apps or from designated stands.';
    } else if (country.safeTaxiService === 'medium') {
      taxiRecommendations = 'Use only registered taxis or ride-sharing apps. Avoid hailing taxis from the street, especially at night.';
    } else {
      taxiRecommendations = 'Taxis may not be safe. Only use pre-booked services recommended by your hotel or trusted ride-sharing apps.';
    }

    let publicTransportRecommendations = '';
    if (country.safePublicTransportRating > 7) {
      publicTransportRecommendations = 'Public transportation is generally safe and reliable. Still maintain normal precautions.';
    } else if (country.safePublicTransportRating > 4) {
      publicTransportRecommendations = 'Public transportation is moderately safe. Avoid traveling alone late at night and stay in well-lit, busy areas.';
    } else {
      publicTransportRecommendations = 'Use public transportation with caution. Avoid traveling alone, especially after dark. Consider alternate transportation options.';
    }

    const transportationInfo = {
      country: country.name,
      taxi_safety: {
        rating: country.safeTaxiService,
        recommendations: taxiRecommendations
      },
      public_transport: {
        rating: country.safePublicTransportRating,
        recommendations: publicTransportRecommendations
      },
      general_recommendations: [
        'Share your live location with someone trusted when using transportation',
        'Keep valuables out of sight while traveling',
        'Be aware of your surroundings and exit routes',
        'Have emergency numbers readily available'
      ]
    };

    res.status(200).json({
      success: true,
      data: transportationInfo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: (error as Error).message,
    });
  }
};

// Get embassy information
export const getEmbassyInfo = async (req: Request, res: Response) => {
  try {
    const { countryName, homeCountry } = req.params;
    
    const country = await Country.findOne({ name: countryName });
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
      });
    }

    // Get embassy information from map
    const embassyInfo = country.embassyInfo.get(homeCountry) || 'No information available';

    res.status(200).json({
      success: true,
      data: {
        host_country: countryName,
        home_country: homeCountry,
        embassy_info: embassyInfo,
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
