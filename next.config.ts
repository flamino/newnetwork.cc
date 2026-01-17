import type { NextConfig } from "next";

/**
 * Next.js configuration
 * Includes settings for API subdomain handling and other app configurations
 */
const nextConfig: NextConfig = {
  /**
   * Enable standalone output for Docker deployment
   * This creates a minimal server.js file with only necessary dependencies
   */
  output: 'standalone',
  
  /**
   * Rewrites configuration for API subdomain support
   * Allows requests from api.newnetwork.cc to be handled by the app
   */
  async rewrites() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'api.newnetwork.cc',
          },
        ],
        destination: '/api/:path*',
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: '(?<host>.*)',
          },
        ],
        destination: '/:path*',
      },
    ];
  },
  
  /**
   * Headers configuration
   * Adds security and CORS headers for API endpoints
   */
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.NEXT_PUBLIC_APP_URL || '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS, HEAD',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
