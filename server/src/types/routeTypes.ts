export interface Node {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  safetyScore: number;
  lightingLevel?: string;
  crowdLevel?: string;
  publicTransportNearby?: boolean;
  cctv?: boolean;
}

export interface Edge {
  startNodeId: string;
  endNodeId: string;
  distance: number;
  estimatedTime: number;
  safetyScore: number;
  transportMode: string;
}

export interface RouteData {
  nodes: Node[];
  edges: Edge[];
  totalDistance: number;
  estimatedTime: number;
  overallSafetyScore: number;
  safestPath: boolean;
  fastestPath: boolean;
}

export interface SafetyAnalysisInput {
  route: RouteData;
  timeOfDay: number;
  isNightTime: boolean;
  weather: {
    condition: string;
    temperature: number;
    visibility: number;
  };
  crimeData: {
    recentIncidents: number;
    riskLevel: string;
  };
}

export type DestinationType = 'beach' | 'mountain' | 'city_center' | 'park' | 'museum';

export interface Destination {
  type: DestinationType;
  name: string;
  latitude: number;
  longitude: number;
  description: string;
}
