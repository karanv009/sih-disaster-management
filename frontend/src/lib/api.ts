/**
 * Disaster Management Platform - API Integration Helper
 * 
 * Future Backend: Node.js + Express + MongoDB
 * Base URL configured via environment variable NEXT_PUBLIC_API_URL
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export async function fetchFromApi<T = unknown>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  try {
    const response = await fetch(url, {
      credentials: 'include',

      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },

      ...options,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : {};

    if (!response.ok) {
      return {
        success: false,
        message: data?.message || 'Request failed',
        error: data?.error || 'Request failed',
        data,
      };
    }

    if (data && typeof data === 'object' && 'success' in data) {
      return data as ApiResponse<T>;
    }

    return {
      success: true,
      data: data as T,
      message: 'Request successful',
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to communicate with Express REST API';
    console.warn(`[API Helper] Connection to backend at ${url} failed or endpoint unavailable.`, message);
    return {
      success: false,
      error: message,
    };
  }
}

export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  CITIZEN_LOGIN: '/api/auth/login',
  AUTHORITY_LOGIN: '/api/auth/login',
  INCIDENTS: '/api/incidents',
  ALERTS: '/api/alerts',
};
