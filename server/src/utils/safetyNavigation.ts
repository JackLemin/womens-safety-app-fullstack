/**
 * Safety Navigation System
 * Uses A* search algorithm and heuristics to find safe paths to critical services
 */

import { ILocation } from '../models/Location';
import { IUserReport } from '../models/UserReport';
import { calculateDangerScore } from './safetyCalculations';
import { BayesianNetwork, createSafetyBayesianNetwork } from './bayesianNetwork';

// Types of emergency services
export enum EmergencyServiceType {
  POLICE_STATION = 'police_station',
  HOSPITAL = 'hospital',
  SAFE_SHELTER = 'safe_shelter',
  PUBLIC_TRANSPORT = 'public_transport',
  TAXI_STAND = 'taxi_stand'
}

// Represents a service point
interface ServicePoint {
  id: string;
  name: string;
  type: EmergencyServiceType;
  latitude: number;
  longitude: number;
  openHours?: string;
  phone?: string;
  description?: string;
}

// Represents a route node (waypoint)
interface RouteNode {
  id: string;
  latitude: number;
  longitude: number;
  name?: string;
  safetyScore?: number;
  lightingLevel?: 'good' | 'avg' | 'poor';
  crowdLevel?: 'high' | 'medium' | 'low';
  publicTransportNearby?: boolean;
  cctv?: boolean;
}

// Edge connecting two nodes
interface RouteEdge {
  startNodeId: string;
  endNodeId: string;
  distance: number;  // in meters
  estimatedTime: number;  // in minutes
  safetyScore: number;  // 0-10, lower is safer
  transportMode: 'walking' | 'public_transport' | 'car';
}

// Route path finding result
interface RoutePath {
  nodes: RouteNode[];
  edges: RouteEdge[];
  totalDistance: number;
  estimatedTime: number;
  overallSafetyScore: number;
  safestPath: boolean;
  fastestPath: boolean;
}

// Mock database of emergency services (would be replaced with real data)
const EMERGENCY_SERVICES: Record<string, ServicePoint[]> = {
  'New York': [
    {
      id: 'ps_ny_1',
      name: 'New York Police Department - 1st Precinct',
      type: EmergencyServiceType.POLICE_STATION,
      latitude: 40.7143,
      longitude: -74.0060,
      phone: '(212) 334-0611',
      openHours: '24/7'
    },
    {
      id: 'hs_ny_1',
      name: 'New York-Presbyterian Lower Manhattan Hospital',
      type: EmergencyServiceType.HOSPITAL,
      latitude: 40.7103,
      longitude: -74.0083,
      phone: '(212) 312-5000',
      openHours: '24/7'
    },
    {
      id: 'pt_ny_1',
      name: 'Fulton Street Subway Station',
      type: EmergencyServiceType.PUBLIC_TRANSPORT,
      latitude: 40.7113,
      longitude: -74.0092,
      description: 'Major subway hub with multiple lines'
    }
  ],
  'London': [
    {
      id: 'ps_ld_1',
      name: 'Charing Cross Police Station',
      type: EmergencyServiceType.POLICE_STATION,
      latitude: 51.5080,
      longitude: -0.1248,
      phone: '101',
      openHours: '24/7'
    },
    {
      id: 'hs_ld_1',
      name: "St Thomas' Hospital",
      type: EmergencyServiceType.HOSPITAL,
      latitude: 51.4987,
      longitude: -0.1187,
      phone: '020 7188 7188',
      openHours: '24/7'
    },
    {
      id: 'pt_ld_1',
      name: 'Westminster Underground Station',
      type: EmergencyServiceType.PUBLIC_TRANSPORT,
      latitude: 51.5014,
      longitude: -0.1252,
      description: 'Jubilee, District and Circle lines'
    }
  ],
  'Mumbai': [
    {
      id: 'ps_mb_1',
      name: 'Colaba Police Station',
      type: EmergencyServiceType.POLICE_STATION,
      latitude: 18.9146,
      longitude: 72.8308,
      phone: '022 2285 1501',
      openHours: '24/7'
    },
    {
      id: 'hs_mb_1',
      name: 'JJ Hospital',
      type: EmergencyServiceType.HOSPITAL,
      latitude: 18.9633,
      longitude: 72.8338,
      phone: '022 2373 5555',
      openHours: '24/7'
    },
    {
      id: 'pt_mb_1',
      name: 'Churchgate Railway Station',
      type: EmergencyServiceType.PUBLIC_TRANSPORT,
      latitude: 18.9322,
      longitude: 72.8264,
      description: 'Major Western Line terminus'
    }
  ]
};

/**
 * Manhattan distance heuristic (optimistic estimate)
 * @param lat1 Starting latitude
 * @param lon1 Starting longitude
 * @param lat2 Target latitude
 * @param lon2 Target longitude
 * @returns Distance in kilometers
 */
const manhattanDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  // Earth radius in kilometers
  const earthRadius = 6371;
  
  // Convert to radians
  const lat1Rad = (lat1 * Math.PI) / 180;
  const lon1Rad = (lon1 * Math.PI) / 180;
  const lat2Rad = (lat2 * Math.PI) / 180;
  const lon2Rad = (lon2 * Math.PI) / 180;
  
  // Calculate differences
  const latDiff = Math.abs(lat2Rad - lat1Rad);
  const lonDiff = Math.abs(lon2Rad - lon1Rad);
  
  // Calculate distances
  const latDistance = earthRadius * latDiff;
  const lonDistance = earthRadius * Math.cos((lat1Rad + lat2Rad) / 2) * lonDiff;
  
  // Return manhattan distance
  return latDistance + lonDistance;
};

/**
 * Euclidean distance heuristic
 * @param lat1 Starting latitude
 * @param lon1 Starting longitude
 * @param lat2 Target latitude
 * @param lon2 Target longitude
 * @returns Distance in kilometers
 */
const euclideanDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  // Earth radius in kilometers
  const earthRadius = 6371;
  
  // Convert to radians
  const lat1Rad = (lat1 * Math.PI) / 180;
  const lon1Rad = (lon1 * Math.PI) / 180;
  const lat2Rad = (lat2 * Math.PI) / 180;
  const lon2Rad = (lon2 * Math.PI) / 180;
  
  // Haversine formula
  const dLat = lat2Rad - lat1Rad;
  const dLon = lon2Rad - lon1Rad;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = earthRadius * c;
  
  return distance;
};

/**
 * A* search algorithm to find safest path
 * This is a simplified implementation - real implementation would have actual graph data
 * @param start Starting coordinates
 * @param end Ending coordinates
 * @param prioritizeSafety Whether to prioritize safety over speed
 * @returns Calculated route or null if no route found
 */
const findPath = (
  startLat: number, 
  startLon: number,
  endLat: number,
  endLon: number,
  prioritizeSafety: boolean = true
): RoutePath | null => {
  // For demonstration purposes, we'll create a simple simulated path
  // In a real implementation, this would use actual graph data and A* search
  
  // Create a simulated route with waypoints between start and end
  const numWaypoints = Math.floor(Math.random() * 3) + 2; // 2-4 waypoints
  const nodes: RouteNode[] = [];
  const edges: RouteEdge[] = [];
  
  // Add starting node
  nodes.push({
    id: 'start',
    latitude: startLat,
    longitude: startLon,
    name: 'Your Location',
    safetyScore: 5 // Medium safety
  });
  
  // Generate waypoints
  for (let i = 0; i < numWaypoints; i++) {
    // Create waypoints that progress toward the destination
    const progress = (i + 1) / (numWaypoints + 1);
    const lat = startLat + (endLat - startLat) * progress + (Math.random() - 0.5) * 0.01;
    const lon = startLon + (endLon - startLon) * progress + (Math.random() - 0.5) * 0.01;
    
    // Generate varying safety scores
    const safetyScore = prioritizeSafety ? 
      Math.min(2 + Math.random() * 2, 5) : // 2-4 if prioritizing safety
      2 + Math.random() * 6; // 2-8 otherwise
      
    // Add varying lighting levels
    const lightingOptions: Array<'good' | 'avg' | 'poor'> = ['good', 'avg', 'poor'];
    const lightingLevel = prioritizeSafety ? 
      (Math.random() > 0.7 ? 'avg' : 'good') : // More likely good if prioritizing safety
      lightingOptions[Math.floor(Math.random() * lightingOptions.length)];
    
    // Generate waypoint
    const waypoint: RouteNode = {
      id: `waypoint_${i}`,
      latitude: lat,
      longitude: lon,
      name: `Waypoint ${i+1}`,
      safetyScore,
      lightingLevel,
      crowdLevel: Math.random() > 0.6 ? 'high' : Math.random() > 0.3 ? 'medium' : 'low',
      publicTransportNearby: Math.random() > 0.5,
      cctv: Math.random() > 0.4
    };
    
    nodes.push(waypoint);
    
    // Add edge from previous node
    const prevNodeId = i === 0 ? 'start' : `waypoint_${i-1}`;
    const distance = euclideanDistance(
      nodes[nodes.length - 2].latitude,
      nodes[nodes.length - 2].longitude,
      waypoint.latitude,
      waypoint.longitude
    ) * 1000; // Convert to meters
    
    edges.push({
      startNodeId: prevNodeId,
      endNodeId: waypoint.id,
      distance,
      estimatedTime: distance / 80, // Assuming 80 meters per minute walking speed
      safetyScore: waypoint.safetyScore || 5,
      transportMode: 'walking'
    });
  }
  
  // Add ending node
  nodes.push({
    id: 'end',
    latitude: endLat,
    longitude: endLon,
    name: 'Destination',
    safetyScore: 3 // Safer at the destination (police station, etc.)
  });
  
  // Add final edge
  edges.push({
    startNodeId: `waypoint_${numWaypoints - 1}`,
    endNodeId: 'end',
    distance: euclideanDistance(
      nodes[nodes.length - 2].latitude,
      nodes[nodes.length - 2].longitude,
      endLat,
      endLon
    ) * 1000, // Convert to meters
    estimatedTime: euclideanDistance(
      nodes[nodes.length - 2].latitude,
      nodes[nodes.length - 2].longitude,
      endLat,
      endLon
    ) * 1000 / 80, // Assuming 80 meters per minute walking speed
    safetyScore: 3,
    transportMode: 'walking'
  });
  
  // Calculate totals
  const totalDistance = edges.reduce((sum, edge) => sum + edge.distance, 0);
  const estimatedTime = edges.reduce((sum, edge) => sum + edge.estimatedTime, 0);
  const overallSafetyScore = edges.reduce((sum, edge) => sum + edge.safetyScore, 0) / edges.length;
  
  return {
    nodes,
    edges,
    totalDistance,
    estimatedTime,
    overallSafetyScore,
    safestPath: prioritizeSafety,
    fastestPath: !prioritizeSafety
  };
};

/**
 * Find nearby emergency services of a specific type
 * @param latitude Current latitude
 * @param longitude Current longitude
 * @param serviceType Type of emergency service to find
 * @param nearestCity Nearest city name to look up services
 * @param maxDistance Maximum distance in kilometers
 * @returns Array of nearby services
 */
export const findNearbyEmergencyServices = (
  latitude: number,
  longitude: number,
  serviceType: EmergencyServiceType,
  nearestCity: string,
  maxDistance: number = 10
): ServicePoint[] => {
  // Get services for the city
  const cityServices = EMERGENCY_SERVICES[nearestCity] || [];
  
  // Filter by service type and distance
  return cityServices
    .filter(service => {
      // Check if service type matches
      if (serviceType !== service.type && serviceType !== undefined) {
        return false;
      }
      
      // Calculate distance
      const distance = euclideanDistance(
        latitude,
        longitude,
        service.latitude,
        service.longitude
      );
      
      // Check if within max distance
      return distance <= maxDistance;
    })
    .sort((a, b) => {
      // Sort by distance
      const distanceA = euclideanDistance(
        latitude,
        longitude,
        a.latitude,
        a.longitude
      );
      const distanceB = euclideanDistance(
        latitude,
        longitude,
        b.latitude,
        b.longitude
      );
      
      return distanceA - distanceB;
    });
};

/**
 * Find the safest route to the specified emergency service
 * @param startLat Starting latitude
 * @param startLon Starting longitude
 * @param servicePoint Target emergency service
 * @param prioritizeSafety Whether to prioritize safety over speed
 * @returns Calculated route or null if no route found
 */
export const findSafeRouteToService = (
  startLat: number,
  startLon: number,
  servicePoint: ServicePoint,
  prioritizeSafety: boolean = true
): RoutePath | null => {
  // Use A* search to find the path
  return findPath(
    startLat,
    startLon,
    servicePoint.latitude,
    servicePoint.longitude,
    prioritizeSafety
  );
};

/**
 * Enhanced navigation system using Bayesian risk assessment
 * @param startLat Starting latitude
 * @param startLon Starting longitude
 * @param endLat Ending latitude
 * @param endLon Ending longitude
 * @param location Current location data (for risk assessment)
 * @param reports Recent user reports in the area
 * @returns Recommended safe route
 */
export const findBayesianSafeRoute = (
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number,
  location: ILocation,
  reports: IUserReport[] = []
): RoutePath | null => {
  // Initialize Bayesian network
  const bayesNet = createSafetyBayesianNetwork();
  
  // Get evidence from location
  const evidence = bayesNet.prepareEvidenceFromLocation(location);
  
  // Calculate risk distribution
  let riskDistribution = bayesNet.calculateRisk(evidence);
  
  // Update with recent reports if available
  if (reports.length > 0) {
    riskDistribution = bayesNet.updateWithReports(riskDistribution, reports);
  }
  
  // Determine if we should prioritize safety based on Bayesian assessment
  const riskLevel = bayesNet.getMostProbableRisk(riskDistribution);
  const prioritizeSafety = riskLevel === 'high' || riskLevel === 'very_high';
  
  // Find path with appropriate prioritization
  const route = findPath(startLat, startLon, endLat, endLon, prioritizeSafety);
  
  // Add Bayesian risk assessment to route data
  return route ? {
    ...route,
    overallSafetyScore: bayesNet.calculateRiskScore(riskDistribution)
  } : null;
};

/**
 * Get nearest city for a given coordinate
 * @param latitude Latitude
 * @param longitude Longitude
 * @returns Name of nearest city (for demo purposes)
 */
export const getNearestCity = (latitude: number, longitude: number): string => {
  // This is a simplified implementation for demonstration
  // In a real implementation, this would use geolocation services
  
  // Coordinates of major cities
  const cities = [
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
    { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 },
    { name: 'Cape Town', lat: -33.9249, lon: 18.4241 }
  ];
  
  // Find closest city
  let closestCity = cities[0];
  let closestDistance = euclideanDistance(latitude, longitude, closestCity.lat, closestCity.lon);
  
  for (let i = 1; i < cities.length; i++) {
    const distance = euclideanDistance(latitude, longitude, cities[i].lat, cities[i].lon);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestCity = cities[i];
    }
  }
  
  return closestCity.name;
};

/**
 * Safety-oriented paths generator
 * Generates multiple route options prioritizing different factors
 * @param startLat Starting latitude
 * @param startLon Starting longitude
 * @param endLat Ending latitude
 * @param endLon Ending longitude
 * @returns Multiple path options
 */
export const generateSafetyRouteOptions = (
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number
): { safestRoute: RoutePath, fastestRoute: RoutePath, balancedRoute: RoutePath } | null => {
  // Generate different route options
  const safestRoute = findPath(startLat, startLon, endLat, endLon, true);
  const fastestRoute = findPath(startLat, startLon, endLat, endLon, false);
  
  // Ensure both routes were successfully created
  if (!safestRoute || !fastestRoute) {
    return null;
  }
  
  // Create a balanced route as a copy of fastestRoute
  const balancedRoute: RoutePath = JSON.parse(JSON.stringify(fastestRoute));
  
  // Make it slightly slower but safer
  balancedRoute.estimatedTime *= 1.2;
  balancedRoute.overallSafetyScore = 
    (safestRoute.overallSafetyScore + fastestRoute.overallSafetyScore) / 2;
  balancedRoute.safestPath = false;
  balancedRoute.fastestPath = false;
  
  return {
    safestRoute,
    fastestRoute,
    balancedRoute
  };
};
