import { ILocation } from '../models/Location';

// Calculate danger score for a location
export const calculateDangerScore = (location: ILocation) => {
  // Normalize values for calculation
  // These should be calculated dynamically in a real app
  const MAX_ASSAULT = 100;
  const MAX_RAPE = 50;
  const MAX_HARASSMENT = 200;
  const MAX_DENSITY = 30000;
  
  // Base crime risk calculation (focused on violent crimes against women)
  const baseCrimeScore = (
    0.35 * (location.assault / MAX_ASSAULT) +
    0.25 * (location.rape / MAX_RAPE) +
    0.10 * (location.harassment / MAX_HARASSMENT)
  ) * 10;
  
  // Context risk factors
  let contextScore = 0;
  
  // Population density factor
  contextScore += (location.populationDensity / MAX_DENSITY) * 0.5;
  
  // Police density factor (inverse relationship)
  const policeFactor = Math.max(0, 1 - (location.policeDensity / 20)) * 0.7;
  contextScore += policeFactor;
  
  // CCTV coverage factor (inverse relationship)
  const cctvFactor = Math.max(0, 1 - (location.cctvCoverage / 100)) * 0.6;
  contextScore += cctvFactor;
  
  // Lighting conditions
  if (location.lighting === 'poor') contextScore += 0.8;
  else if (location.lighting === 'avg') contextScore += 0.4;
  
  // Time of day risk
  if (location.timeOfDayRisk === 'high') contextScore += 0.9;
  else if (location.timeOfDayRisk === 'med') contextScore += 0.5;
  
  // Urban/rural factor
  if (location.urbanRural === 'urban') contextScore += 0.3;
  
  // Festival/crowd risk
  if (location.festivalRisk === 'high') contextScore += 0.7;
  else if (location.festivalRisk === 'med') contextScore += 0.3;
  
  // Calculate final score
  let finalScore = baseCrimeScore + contextScore;
  
  // Cap at maximum of 10
  finalScore = Math.min(finalScore, 10);
  
  return {
    score: finalScore,
    factors: {
      base_crime_score: baseCrimeScore,
      context_score: contextScore,
      police_factor: policeFactor,
      cctv_factor: cctvFactor
    }
  };
};

// Generate time-based risk data
export const generateTimeRiskData = (location: ILocation) => {
  // Generate hourly risk data (24 hour format)
  const hourlyRisks = [];
  
  // Base factors for this calculation
  const baseRisk = location.safetyIndex / 10; // normalize to 0-1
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
  
  return hourlyRisks;
};

// Get safety recommendations based on location data
export const getSafetyRecommendations = (location: ILocation): string[] => {
  const tips: string[] = [];
  
  // Basic safety tips for all locations
  tips.push('Share your location with trusted contacts when traveling');
  tips.push('Keep emergency numbers saved and readily accessible');
  
  // Add specific tips based on location factors
  if (location.safetyIndex > 7) {
    tips.push('Avoid traveling alone, especially after dark');
    tips.push('Use trusted transportation services rather than walking');
    tips.push('Stay in well-lit, populated areas');
  }
  
  if (location.lighting === 'poor') {
    tips.push('Carry a small flashlight or use your phone light in poorly lit areas');
    tips.push('Avoid shortcuts through dark or isolated areas');
  }
  
  if (location.policeDensity < 10) {
    tips.push('Note the locations of police stations near your accommodations');
    tips.push('Consider using a personal safety app with SOS features');
  }
  
  if (location.cctvCoverage < 30) {
    tips.push('Stay in areas with security cameras when possible');
    tips.push('Be extra vigilant in areas without surveillance');
  }
  
  if (location.urbanRural === 'rural') {
    tips.push('Research transportation options in advance as services may be limited');
    tips.push('Keep extra battery power for your devices as charging options may be limited');
  }
  
  if (location.festivalRisk === 'high' || location.festivalRisk === 'med') {
    tips.push('Be cautious in crowded events and keep belongings secure');
    tips.push('Establish meeting points with companions in case you get separated');
  }
  
  return tips;
};
