/**
 * Health check API endpoint tests
 * Tests the /api/health endpoint to ensure it returns proper health status
 */

import { GET, HEAD } from '@/app/api/health/route';
import { NextRequest } from 'next/server';

/**
 * Mock NextRequest for testing
 * @param {string} url - The URL to mock
 * @returns {NextRequest} Mocked NextRequest object
 */
function createMockRequest(url: string = 'http://localhost:3000/api/health'): NextRequest {
  return new NextRequest(url);
}

/**
 * Test suite for Health Check API
 */
describe('Health Check API', () => {
  /**
   * Test that GET /api/health returns healthy status
   */
  it('should return healthy status with 200 status code', async () => {
    const request = createMockRequest();
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('status');
    expect(data.status).toBe('healthy');
    expect(data).toHaveProperty('timestamp');
    expect(data).toHaveProperty('uptime');
    expect(data).toHaveProperty('service', 'newnetwork.cc');
    expect(data).toHaveProperty('checks');
    expect(data.checks).toHaveProperty('server', 'ok');
    expect(data.checks).toHaveProperty('memory');
    expect(data.checks.memory).toHaveProperty('used');
    expect(data.checks.memory).toHaveProperty('total');
    expect(data.checks.memory).toHaveProperty('unit', 'MB');
  });

  /**
   * Test that health check response includes required fields
   */
  it('should include all required health check fields', async () => {
    const request = createMockRequest();
    const response = await GET(request);
    const data = await response.json();

    expect(data).toHaveProperty('status');
    expect(data).toHaveProperty('timestamp');
    expect(data).toHaveProperty('uptime');
    expect(data).toHaveProperty('environment');
    expect(data).toHaveProperty('version');
    expect(data).toHaveProperty('service');
    expect(data).toHaveProperty('checks');
    expect(data.checks).toHaveProperty('server');
    expect(data.checks).toHaveProperty('memory');
    expect(data.checks).toHaveProperty('uptime');
  });

  /**
   * Test that health check returns proper cache headers
   */
  it('should return proper cache control headers', async () => {
    const request = createMockRequest();
    const response = await GET(request);

    expect(response.headers.get('Cache-Control')).toBe('no-cache, no-store, must-revalidate');
    expect(response.headers.get('Pragma')).toBe('no-cache');
    expect(response.headers.get('Expires')).toBe('0');
    expect(response.headers.get('Content-Type')).toBe('application/json');
  });

  /**
   * Test that HEAD request returns 200 status
   */
  it('should handle HEAD requests correctly', async () => {
    const request = createMockRequest();
    const response = await HEAD(request);

    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-cache, no-store, must-revalidate');
  });

  /**
   * Test that health check response has valid timestamp format
   */
  it('should return valid ISO timestamp', async () => {
    const request = createMockRequest();
    const response = await GET(request);
    const data = await response.json();

    // Check if timestamp is valid ISO string
    const timestamp = new Date(data.timestamp);
    expect(timestamp.toISOString()).toBe(data.timestamp);
  });

  /**
   * Test that memory usage is reported correctly
   */
  it('should report memory usage in MB', async () => {
    const request = createMockRequest();
    const response = await GET(request);
    const data = await response.json();

    expect(data.checks.memory.unit).toBe('MB');
    expect(typeof data.checks.memory.used).toBe('number');
    expect(typeof data.checks.memory.total).toBe('number');
    expect(data.checks.memory.used).toBeGreaterThanOrEqual(0);
    expect(data.checks.memory.total).toBeGreaterThanOrEqual(0);
  });

  /**
   * Test that uptime is reported correctly
   */
  it('should report uptime as a number', async () => {
    const request = createMockRequest();
    const response = await GET(request);
    const data = await response.json();

    expect(typeof data.uptime).toBe('number');
    expect(data.uptime).toBeGreaterThanOrEqual(0);
    expect(typeof data.checks.uptime).toBe('number');
    expect(data.checks.uptime).toBeGreaterThanOrEqual(0);
  });
});
