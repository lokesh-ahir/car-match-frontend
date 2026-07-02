export interface CarRecommendation {
  brand: string;
  model: string;
  launchYear: number;
  segment: string;
  fuelType: string;
  exShowroomPrice: number | { min: number; max: number };
  notableFeatures: string;
  relevanceScore: number;
  suitabilityReason: string;
}

export interface HistoryEntry {
  id: string;
  query: string;
  results: CarRecommendation[];
  timestamp: number;
}

export interface ApiErrorResponse {
  error: string;
}
