import type { CarRecommendation, ApiErrorResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export class ApiError extends Error {
  public status: number;
  public serverMessage: string;

  constructor(status: number, serverMessage: string) {
    super(serverMessage);
    this.name = 'ApiError';
    this.status = status;
    this.serverMessage = serverMessage;
  }
}

export class NetworkError extends Error {
  constructor(message: string = 'Server unreachable. Check your connection and retry.') {
    super(message);
    this.name = 'NetworkError';
  }
}

export async function fetchRecommendations(query: string): Promise<CarRecommendation[]> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
  } catch {
    throw new NetworkError();
  }

  if (!response.ok) {
    let errorMessage = 'Something went wrong. Please try again.';
    try {
      const errorBody: ApiErrorResponse = await response.json();
      if (errorBody.error) {
        errorMessage = errorBody.error;
      }
    } catch {
      // Could not parse error body, use default message
    }
    throw new ApiError(response.status, errorMessage);
  }

  const data: { recommendations: CarRecommendation[] } = await response.json();
  return data.recommendations;
}
