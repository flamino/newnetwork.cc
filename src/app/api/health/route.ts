import { NextRequest, NextResponse } from 'next/server';

/**
 * Health check response interface
 * @interface HealthCheckResponse
 */
interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  service: string;
  checks: {
    server: string;
    memory: {
      used: number;
      total: number;
      unit: string;
    };
    uptime: number;
  };
}

/**
 * Health check API route handler
 * Provides system health status including server status, memory usage, and uptime
 * 
 * @param {NextRequest} request - The incoming request object
 * @returns {Promise<NextResponse>} JSON response with health check data
 * 
 * @example
 * // GET /api/health
 * // Returns: { status: 'healthy', timestamp: '...', uptime: 123, ... }
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    /**
     * Basic health check data
     * @type {HealthCheckResponse}
     */
    const healthData: HealthCheckResponse = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
      service: 'newnetwork.cc',
      checks: {
        server: 'ok',
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
          unit: 'MB',
        },
        uptime: Math.round(process.uptime()),
      },
    };

    // Optional: Add database connectivity check if you have a database
    // You can uncomment and modify this section if you add database connectivity
    /*
    try {
      // Example database health check (uncomment and modify as needed)
      // await checkDatabaseConnection();
      healthData.checks.database = 'ok';
    } catch (error) {
      healthData.checks.database = 'error';
      healthData.status = 'degraded';
    }
    */

    // Optional: Add external service checks
    // You can add checks for external APIs or services your app depends on
    /*
    try {
      // Example external service check
      // await checkExternalService();
      healthData.checks.externalServices = 'ok';
    } catch (error) {
      healthData.checks.externalServices = 'error';
      healthData.status = 'degraded';
    }
    */

    /**
     * Determine HTTP status code based on health status
     * @type {number}
     */
    const statusCode = healthData.status === 'healthy' ? 200 : 503;

    return NextResponse.json(healthData, {
      status: statusCode,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    /**
     * Error response when health check fails
     * @type {object}
     */
    const errorResponse = {
      status: 'unhealthy' as const,
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error',
      service: 'newnetwork.cc',
    };

    return NextResponse.json(errorResponse, {
      status: 503,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Content-Type': 'application/json',
      },
    });
  }
}

/**
 * Simple ping endpoint for basic connectivity checks
 * Returns 200 OK with no body for HEAD requests
 * 
 * @param {NextRequest} request - The incoming request object
 * @returns {NextResponse} Empty response with 200 status
 */
export async function HEAD(request: NextRequest): Promise<NextResponse> {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  });
}
