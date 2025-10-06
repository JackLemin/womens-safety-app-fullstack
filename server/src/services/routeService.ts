import { RouteData, DestinationType, Destination, SafetyAnalysisInput } from '../types/routeTypes';
import { BayesianNetwork } from '../utils/bayesianNetwork';
import axios from 'axios';
import * as geolib from 'geolib';
import { config } from '../config/config';

export class RouteService {
  private static instance: RouteService;
  private bayesianNetwork: BayesianNetwork;
  private destinations: Destination[];

  private constructor() {
    this.bayesianNetwork = new BayesianNetwork();
    this.destinations = [
      {
        type: 'beach',
        name: 'Copacabana Beach',
        latitude: -22.9708, // Rio de Janeiro
        longitude: -43.1830,
        description: 'Famous beach with beautiful views and vibrant atmosphere'
      },
      {
        type: 'beach',
        name: 'Bondi Beach',
        latitude: -33.8914, // Sydney
        longitude: 151.2750,
        description: 'Iconic Australian beach with great surfing'
      },
      {
        type: 'mountain',
        name: 'Sugarloaf Mountain',
        latitude: -22.9519, // Rio de Janeiro
        longitude: -43.1729,
        description: 'Iconic mountain with cable car and stunning views'
      },
      {
        type: 'mountain',
        name: 'Mount Fuji',
        latitude: 35.3606, // Japan
        longitude: 138.7275,
        description: 'Japan\'s highest mountain and sacred site'
      },
      {
        type: 'city_center',
        name: 'Christ the Redeemer',
        latitude: -22.9519, // Rio de Janeiro
        longitude: -43.2105,
        description: 'World-famous statue overlooking the city'
      },
      {
        type: 'city_center',
        name: 'Eiffel Tower',
        latitude: 48.8584, // Paris
        longitude: 2.2945,
        description: 'Iconic Paris landmark and engineering marvel'
      },
      {
        type: 'park',
        name: 'Tijuca Forest National Park',
        latitude: -22.9347, // Rio de Janeiro
        longitude: -43.2050,
        description: 'Large urban forest with hiking trails and waterfalls'
      },
      {
        type: 'park',
        name: 'Central Park',
        latitude: 40.7851, // New York
        longitude: -73.9683,
        description: 'Iconic urban park with diverse activities'
      },
      {
        type: 'museum',
        name: 'Museum of Tomorrow',
        latitude: -22.9068, // Rio de Janeiro
        longitude: -43.1729,
        description: 'Modern museum focusing on sustainability and future'
      },
      {
        type: 'museum',
        name: 'British Museum',
        latitude: 51.5194, // London
        longitude: -0.1270,
        description: 'World-renowned museum with ancient artifacts'
      }
    ];
  }


  public static getInstance(): RouteService {
    if (!RouteService.instance) {
      RouteService.instance = new RouteService();
    }
    return RouteService.instance;
  }

  public async getRoutes(startAddress: string, destinationType: DestinationType): Promise<RouteData[]> {
    try {
      const destination = this.destinations.find(d => d.type === destinationType);
      if (!destination) {
        throw new Error(`Destination type ${destinationType} not found`);
      }

      const currentTime = new Date();
      const isNightTime = currentTime.getHours() >= 22 || currentTime.getHours() < 6;

      // Mock data for development
      const weather = {
        condition: 'clear',
        temperature: 25,
        visibility: 10000
      };

      const crimeData = {
        recentIncidents: 5,
        riskLevel: 'moderate'
      };

      // Mock route generation
      const routes = this.generateMockRoutes(startAddress, destination);

      const analyzedRoutes = routes.map((route) => {
        const safetyScore = this.bayesianNetwork.calculateSafetyScore({
          route,
          timeOfDay: currentTime.getHours(),
          isNightTime,
          weather,
          crimeData
        });

        return {
          ...route,
          overallSafetyScore: safetyScore,
          safestPath: false,
          fastestPath: false
        };
      });

      const sortedRoutes = analyzedRoutes.sort((a, b) => {
        if (a.overallSafetyScore === b.overallSafetyScore) {
          return a.estimatedTime - b.estimatedTime;
        }
        return b.overallSafetyScore - a.overallSafetyScore;
      });

      // Mark the safest and fastest routes
      sortedRoutes[0].safestPath = true;
      sortedRoutes[0].fastestPath = true;

      return sortedRoutes;
    } catch (error) {
      console.error('Error in getRoutes:', error);
      throw error;
    }
  }

  private generateMockRoutes(startAddress: string, destination: Destination): RouteData[] {
    // Simple mock route generation based on distance
    const startCoords = startAddress.split(',').map(Number);
    const distance = geolib.getDistance(
      { latitude: startCoords[0], longitude: startCoords[1] },
      { latitude: destination.latitude, longitude: destination.longitude }
    );

    const baseTime = Math.round(distance / 1000 * 0.5); // Rough estimate of 50 minutes per km

    return [
      {
        nodes: [
          {
            id: 'start',
            name: 'Start Location',
            latitude: startCoords[0],
            longitude: startCoords[1],
            safetyScore: 8.5
          },
          {
            id: 'mid',
            name: 'Midpoint',
            latitude: (startCoords[0] + destination.latitude) / 2,
            longitude: (startCoords[1] + destination.longitude) / 2,
            safetyScore: 7.8
          },
          {
            id: 'end',
            name: destination.name,
            latitude: destination.latitude,
            longitude: destination.longitude,
            safetyScore: 8.2
          }
        ],
        edges: [
          {
            startNodeId: 'start',
            endNodeId: 'mid',
            distance: distance / 2,
            estimatedTime: baseTime / 2,
            safetyScore: 8.0,
            transportMode: 'transit'
          },
          {
            startNodeId: 'mid',
            endNodeId: 'end',
            distance: distance / 2,
            estimatedTime: baseTime / 2,
            safetyScore: 8.2,
            transportMode: 'transit'
          }
        ],
        totalDistance: distance,
        estimatedTime: baseTime,
        overallSafetyScore: 8.0,
        safestPath: false,
        fastestPath: false
      }
    ];

      sortedRoutes[0].safestPath = true;
      const fastestRoute = sortedRoutes.reduce((prev: RouteData, current: RouteData) => 
        prev.estimatedTime < current.estimatedTime ? prev : current
      );
      fastestRoute.fastestPath = true;

      return sortedRoutes;
    } catch (error) {
      console.error('Error in RouteService:', error);
      throw error;
    }
  }
    try {
      // Get current time for safety analysis
      const currentTime = new Date();
      const isNightTime = currentTime.getHours() >= 22 || currentTime.getHours() < 6;

      // Get weather conditions (mocked for now)
      const weather = await this.getWeatherConditions();

      // Get crime data (mocked for now)
      const crimeData = await this.getCrimeData();

      // Generate possible routes (mocked for now)
      const routes = await this.generateRoutes(startAddress, destinationType);

      // Analyze each route using Bayesian network
      const analyzedRoutes = routes.map(route => {
        const safetyScore = this.bayesianNetwork.calculateSafetyScore({
          route,
          timeOfDay: currentTime.getHours(),
          isNightTime,
          weather,
          crimeData
        });

        return {
          ...route,
          overallSafetyScore: safetyScore,
          safestPath: false,
          fastestPath: false
        };
      });

      return analyzedRoutes;
    } catch (error) {
      console.error('Error in RouteService:', error);
      throw error;
    }
  }

  private async getWeatherConditions(): Promise<{ condition: string; temperature: number; visibility: number }> {
    try {
      if (!config.openWeatherMapApiKey) {
        throw new Error('OpenWeatherMap API key not found');
      }

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            lat: -22.9068, // Rio de Janeiro
            lon: -43.1729,
            units: 'metric',
            appid: config.openWeatherMapApiKey
          }
        }
      );

      const weatherData = response.data;
      return {
        condition: weatherData.weather[0].description,
        temperature: weatherData.main.temp,
        visibility: weatherData.visibility
      };
    } catch (error) {
      console.error('Error getting weather:', error);
      return {
        condition: 'clear',
        temperature: 20,
        visibility: 10000
      };
    }
  }
    // TODO: Implement actual weather API call
    return {
      condition: 'clear',
      temperature: 20,
      visibility: 10000
    };
  }

  private async getCrimeData(): Promise<{ recentIncidents: number; riskLevel: string }> {
    try {
      // Use a crime data API (mocked for now)
      // In production, you would use a real crime data API
      return {
        recentIncidents: 5,
        riskLevel: 'low'
      };
    } catch (error) {
      console.error('Error getting crime data:', error);
      return {
        recentIncidents: 5,
        riskLevel: 'low'
      };
    }
  }
    // TODO: Implement actual crime data API call
    return {
      recentIncidents: 5,
      riskLevel: 'low'
    };
  }

  private async getRealRoutes(startAddress: string, destination: Destination): Promise<RouteData[]> {
    try {
      if (!config.googleMapsApiKey) {
        throw new Error('Google Maps API key not found');
      }

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/directions/json`,
        {
          params: {
            origin: startAddress,
            destination: `${destination.latitude},${destination.longitude}`,
            mode: 'walking',
            alternatives: true,
            key: config.googleMapsApiKey
          }
        }
      );

      const routes = response.data.routes.map((route: any) => {
        const nodes = route.legs[0].steps.map((step: any, index: number) => ({
          id: `step${index}`,
          name: step.html_instructions,
          latitude: step.end_location.lat,
          longitude: step.end_location.lng,
          safetyScore: 4.5 // Initial score, will be adjusted by Bayesian network
        }));

        const edges = route.legs[0].steps.map((step: any, index: number) => ({
          startNodeId: `step${index}`,
          endNodeId: `step${index + 1}`,
          distance: step.distance.value,
          estimatedTime: step.duration.value,
          safetyScore: 4.5,
          transportMode: 'walk'
        }));

        return {
          nodes,
          edges,
          totalDistance: route.legs[0].distance.value,
          estimatedTime: route.legs[0].duration.value,
          overallSafetyScore: 0,
          safestPath: false,
          fastestPath: false
        };
      });

      return routes;
    } catch (error) {
      console.error('Error getting real routes:', error);
      throw error;
    }
  }
    // TODO: Implement actual route generation using a routing service
    return [
      {
        nodes: [
          { id: 'start', name: 'Current Location', latitude: 40.7128, longitude: -74.0060, safetyScore: 4.5 },
          { id: 'mid1', name: 'Midway Point', latitude: 40.7138, longitude: -74.0070, safetyScore: 4.0 },
          { id: 'end', name: 'Destination', latitude: 40.7148, longitude: -74.0080, safetyScore: 4.2 }
        ],
        edges: [
          { startNodeId: 'start', endNodeId: 'mid1', distance: 500, estimatedTime: 300, safetyScore: 4.5, transportMode: 'walk' },
          { startNodeId: 'mid1', endNodeId: 'end', distance: 500, estimatedTime: 300, safetyScore: 4.0, transportMode: 'walk' }
        ],
        totalDistance: 1000,
        estimatedTime: 600
      },
      {
        nodes: [
          { id: 'start', name: 'Current Location', latitude: 40.7128, longitude: -74.0060, safetyScore: 4.5 },
          { id: 'mid2', name: 'Alternative Route', latitude: 40.7135, longitude: -74.0075, safetyScore: 3.8 },
          { id: 'end', name: 'Destination', latitude: 40.7148, longitude: -74.0080, safetyScore: 4.2 }
        ],
        edges: [
          { startNodeId: 'start', endNodeId: 'mid2', distance: 600, estimatedTime: 360, safetyScore: 4.5, transportMode: 'walk' },
          { startNodeId: 'mid2', endNodeId: 'end', distance: 600, estimatedTime: 360, safetyScore: 3.8, transportMode: 'walk' }
        ],
        totalDistance: 1200,
        estimatedTime: 720
      }
    ];
  }
}
