/**
 * Bayesian Network for advanced risk assessment in women's safety app
 * This implementation provides probabilistic modeling of safety factors
 */

import { SafetyAnalysisInput } from '../types/routeTypes';

// Node types in our Bayesian network
type NodeType = 'risk_factor' | 'safety_indicator' | 'outcome';

// Simplified Bayesian Network Node
interface BayesNode {
  id: string;
  name: string;
  type: NodeType;
  states: string[];
  probabilities: Record<string, number>;
  parents: string[];
  // Conditional Probability Table - simplified for implementation
  cpt: Record<string, number>;
}

// Simplified Bayesian Network Node
interface BayesNode {
  id: string;
  name: string;
  type: NodeType;
  states: string[];
  probabilities: Record<string, number>;
  parents: string[];
  // Conditional Probability Table - simplified for implementation
  cpt: Record<string, number>;
}

// Main Bayesian Network class
export class BayesianNetwork {
  private nodes: Map<string, BayesNode>;
  
  constructor() {
    this.nodes = new Map();
    this.initializeNetwork();
  }
  
  private initializeNetwork() {
    // Define time of day node
    this.addNode({
      id: 'time_of_day',
      name: 'Time of Day',
      type: 'risk_factor',
      states: ['morning', 'afternoon', 'evening', 'night'],
      probabilities: { morning: 0.25, afternoon: 0.25, evening: 0.25, night: 0.25 },
      parents: [],
      cpt: { morning: 0.25, afternoon: 0.25, evening: 0.25, night: 0.25 }
    });
    
    // Define lighting node (no parents)
    this.addNode({
      id: 'lighting',
      name: 'Lighting Conditions',
      type: 'risk_factor',
      states: ['good', 'avg', 'poor'],
      probabilities: { good: 0.3, avg: 0.4, poor: 0.3 },
      parents: [],
      cpt: { good: 0.3, avg: 0.4, poor: 0.3 }
    });
    
    // Define security presence node (no parents)
    this.addNode({
      id: 'security',
      name: 'Security Presence',
      type: 'safety_indicator',
      states: ['high', 'medium', 'low'],
      probabilities: { high: 0.3, medium: 0.4, low: 0.3 },
      parents: [],
      cpt: { high: 0.3, medium: 0.4, low: 0.3 }
    });
    
    // Define safety risk node (with parents)
    this.addNode({
      id: 'safety_risk',
      name: 'Overall Safety Risk',
      type: 'outcome',
      states: ['low', 'medium', 'high', 'very_high'],
      probabilities: {},  // Will be calculated based on parents
      parents: ['crime_rate', 'time_of_day', 'lighting', 'security'],
      cpt: this.generateSafetyRiskCPT()
    });
  }
  
  // Generate a simplified CPT for the safety risk node
  private generateSafetyRiskCPT(): Record<string, number> {
    // Generate CPT entries for all combinations of parent states
    const cpt: Record<string, number> = {};
    
    // Define state combinations and their probabilities
    const stateCombinations = [
      // Low risk scenarios
      {
        crimeRate: 'low',
        timeOfDay: 'morning',
        lighting: 'good',
        security: 'high',
        probabilities: { low: 0.9, medium: 0.08, high: 0.02, very_high: 0.0 }
      },
      // Medium risk scenarios
      {
        crimeRate: 'medium',
        timeOfDay: 'evening',
        lighting: 'avg',
        security: 'medium',
        probabilities: { low: 0.6, medium: 0.3, high: 0.08, very_high: 0.02 }
      },
      // High risk scenarios
      {
        crimeRate: 'high',
        timeOfDay: 'night',
        lighting: 'poor',
        security: 'low',
        probabilities: { low: 0.05, medium: 0.15, high: 0.3, very_high: 0.5 }
      }
    ];

    // Generate CPT entries for each combination
    for (const combo of stateCombinations) {
      const key = `crime_rate:${combo.crimeRate},time_of_day:${combo.timeOfDay},lighting:${combo.lighting},security:${combo.security}`;
      Object.entries(combo.probabilities).forEach(([state, prob]) => {
        cpt[`${key}:${state}`] = prob;
      });
    }

    return cpt;
  }
  
  // Add a node to the network
  private addNode(node: BayesNode) {
    this.nodes.set(node.id, node);
  }
  
  // Calculate risk based on evidence
  public calculateRisk(evidence: Record<string, string>): Record<string, number> {
    // In a real implementation, this would use proper Bayesian inference
    // This is a simplified version for demonstration
    
    // Initialize result with default probability distribution
    const safetyNode = this.nodes.get('safety_risk')!;
    const result: Record<string, number> = {};
    
    // Simple approximation of Bayesian inference
    // If we have evidence matching specific scenarios, use them
    
    // Gather evidence values
    const crimeRate = evidence['crime_rate'] || 'medium';
    const timeOfDay = evidence['time_of_day'] || 'afternoon';
    const lighting = evidence['lighting'] || 'avg';
    const security = evidence['security'] || 'medium';
    
    // Check if we have a matching CPT entry
    const key = `crime_rate:${crimeRate},time_of_day:${timeOfDay},lighting:${lighting},security:${security}`;
    
    // High risk factors
    let highRiskFactors = 0;
    if (crimeRate === 'high') highRiskFactors++;
    if (timeOfDay === 'night') highRiskFactors++;
    if (lighting === 'poor') highRiskFactors++;
    if (security === 'low') highRiskFactors++;
    
    // Use risk factors to approximate probability distribution
    if (highRiskFactors === 0) {
      result['low'] = 0.7;
      result['medium'] = 0.25;
      result['high'] = 0.05;
      result['very_high'] = 0.0;
    } else if (highRiskFactors === 1) {
      result['low'] = 0.4;
      result['medium'] = 0.4;
      result['high'] = 0.15;
      result['very_high'] = 0.05;
    } else if (highRiskFactors === 2) {
      result['low'] = 0.2;
      result['medium'] = 0.35;
      result['high'] = 0.35;
      result['very_high'] = 0.1;
    } else if (highRiskFactors === 3) {
      result['low'] = 0.1;
      result['medium'] = 0.2;
      result['high'] = 0.4;
      result['very_high'] = 0.3;
    } else {
      result['low'] = 0.05;
      result['medium'] = 0.15;
      result['high'] = 0.3;
      result['very_high'] = 0.5;
    }
    
    return result;
  }
  
  // Prepare evidence from location data
  public prepareEvidenceFromLocation(location: any, hour: number = new Date().getHours()): Record<string, string> {
    const evidence: Record<string, string> = {};
    
    // Map crime rate evidence
    const crimeScore = (location.recentIncidents || 0) / 3;
    if (crimeScore > 40) evidence['crime_rate'] = 'high';
    else if (crimeScore > 20) evidence['crime_rate'] = 'medium';
    else evidence['crime_rate'] = 'low';
    
    // Map time of day evidence
    if (hour >= 5 && hour < 12) evidence['time_of_day'] = 'morning';
    else if (hour >= 12 && hour < 17) evidence['time_of_day'] = 'afternoon';
    else if (hour >= 17 && hour < 21) evidence['time_of_day'] = 'evening';
    else evidence['time_of_day'] = 'night';
    
    // Map lighting evidence
    evidence['lighting'] = location.lightingLevel || 'avg';
    
    // Map security evidence
    evidence['security'] = location.publicTransportNearby ? 'high' : 'medium';
    
    return evidence;
  }

  private getCrimeRiskScore(crimeData: { recentIncidents: number; riskLevel: string }): number {
    // Calculate crime risk based on recent incidents and risk level
    let score = 1.0;
    
    // Adjust score based on recent incidents
    if (crimeData.recentIncidents > 0) {
      score -= crimeData.recentIncidents * 0.05;
    }
    
    // Adjust score based on risk level
    switch (crimeData.riskLevel) {
      case 'high':
        score -= 0.3;
        break;
      case 'medium':
        score -= 0.15;
        break;
      case 'low':
        score -= 0.05;
        break;
    }
    
    return Math.max(0.1, Math.min(1.0, score));
  }

  private getTimeOfDayScore(hour: number): number {
    if (hour >= 6 && hour < 18) return 0.9; // Daytime
    if (hour >= 18 && hour < 22) return 0.7; // Evening
    return 0.5; // Nighttime;
  }

  private getWeatherScore(weather: { condition: string; temperature: number; visibility: number }): number {
    let score = 1.0;
    
    // Adjust score based on weather conditions
    switch (weather.condition.toLowerCase()) {
      case 'rain':
      case 'thunderstorm':
        score -= 0.3;
        break;
      case 'snow':
        score -= 0.4;
        break;
      case 'fog':
        score -= 0.5;
        break;
      case 'clear':
      case 'sunny':
        score += 0.1;
        break;
    }
    
    // Adjust score based on temperature
    if (weather.temperature < 0) {
      score -= 0.2;
    } else if (weather.temperature > 35) {
      score -= 0.1;
    }
    
    // Adjust score based on visibility
    if (weather.visibility < 1000) {
      score -= 0.2;
    }
    
    return Math.max(0.1, Math.min(1.0, score));
  }
  
  // Get the most probable risk level
  public getMostProbableRisk(riskDistribution: Record<string, number>): string {
    let maxProb = 0;
    let maxState = '';
    
    for (const [state, prob] of Object.entries(riskDistribution)) {
      if (prob > maxProb) {
        maxProb = prob;
        maxState = state;
      }
    }
    
    return maxState;
  }
  
  // Calculate safety score
  public calculateSafetyScore(input: SafetyAnalysisInput): number {
    // Calculate individual scores
    const timeScore = this.getTimeOfDayScore(input.timeOfDay);
    const crimeScore = this.getCrimeRiskScore(input.crimeData);
    const weatherScore = this.getWeatherScore(input.weather);
    
    // Calculate weighted safety score
    const safetyScore = (
      (timeScore * 0.4) +
      (crimeScore * 0.4) +
      (weatherScore * 0.2)
    );
    
    // Normalize to 0-1 range
    return Math.max(0, Math.min(1, safetyScore));
  }
  
  // Helper to shift probability distribution
  private shiftRiskDistribution(
    distribution: Record<string, number>, 
    amount: number, 
    direction: 'higher' | 'lower'
  ): void {
    const states = ['low', 'medium', 'high', 'very_high'];
    
    if (direction === 'higher') {
      // Shift probabilities toward higher risk
      distribution['low'] = Math.max(0, distribution['low'] - amount);
      distribution['medium'] = Math.max(0, distribution['medium'] - amount / 2);
      distribution['high'] = Math.min(1, distribution['high'] + amount / 2);
      distribution['very_high'] = Math.min(1, distribution['very_high'] + amount);
    } else {
      // Shift probabilities toward lower risk
      distribution['low'] = Math.min(1, distribution['low'] + amount);
      distribution['medium'] = Math.min(1, distribution['medium'] + amount / 2);
      distribution['high'] = Math.max(0, distribution['high'] - amount / 2);
      distribution['very_high'] = Math.max(0, distribution['very_high'] - amount);
    }
    
    // Normalize to ensure total is 1
    const total = Object.values(distribution).reduce((sum, val) => sum + val, 0);
    for (const state of states) {
      distribution[state] = distribution[state] / total;
    }
  }
  
  // Update risk distribution based on user reports
  public updateWithReports(distribution: Record<string, number>, reports: any[]): Record<string, number> {
    // Create a copy of the distribution to avoid modifying the original
    const updatedDistribution = { ...distribution };
    
    // If no reports, return the original distribution
    if (!reports || reports.length === 0) {
      return updatedDistribution;
    }
    
    // Count high severity reports
    const highSeverityCount = reports.filter(report => report.severity === 'high').length;
    
    // Count recent reports (within last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recentReportsCount = reports.filter(report => {
      const reportDate = new Date(report.createdAt);
      return reportDate >= oneWeekAgo;
    }).length;
    
    // Adjust risk based on reports
    if (highSeverityCount > 0 || recentReportsCount > 3) {
      // Significant risk increase
      this.shiftRiskDistribution(updatedDistribution, 0.2, 'higher');
    } else if (reports.length > 0) {
      // Moderate risk increase
      this.shiftRiskDistribution(updatedDistribution, 0.1, 'higher');
    }
    
    return updatedDistribution;
  }
  
  // Calculate a numerical risk score from the probability distribution
  public calculateRiskScore(distribution: Record<string, number>): number {
    // Weighted sum of probabilities
    // low = 0.0, medium = 0.33, high = 0.67, very_high = 1.0
    const weights = {
      'low': 0.0,
      'medium': 0.33,
      'high': 0.67,
      'very_high': 1.0
    };
    
    let score = 0;
    for (const [state, prob] of Object.entries(distribution)) {
      score += prob * weights[state as keyof typeof weights];
    }
    
    // Scale to 0-10 range
    return score * 10;
  }
}

// Factory function to create and return a configured Bayesian network
export const createSafetyBayesianNetwork = (): BayesianNetwork => {
  return new BayesianNetwork();
};
