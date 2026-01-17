# API Subdomain Setup Documentation

This document describes how the API subdomain functionality works and how to configure it.

## Overview

The application supports accessing API endpoints through a dedicated API subdomain (`api.newnetwork.cc`). This allows for clean separation between the web application and API endpoints, and enables CORS and routing configurations specific to API requests.

## Architecture

```mermaid
graph TB
    subgraph "Client Requests"
        A1[api.newnetwork.cc/health]
        A2[newnetwork.cc/api/health]
        A3[api.localhost:3000/health]
    end
    
    subgraph "Next.js Application"
        B[Middleware]
        C[URL Rewrite]
        D[API Routes]
    end
    
    subgraph "API Endpoints"
        E[/api/health]
        F[/api/*]
    end
    
    A1 --> B
    A2 --> B
    A3 --> B
    B --> C
    C --> D
    D --> E
    D --> F
```

## Request Flow

```mermaid
sequenceDiagram
    participant Client
    participant Middleware as Next.js Middleware
    participant Config as next.config.ts
    participant API as API Route Handler
    
    Client->>Middleware: Request to api.newnetwork.cc/health
    Middleware->>Middleware: Detect API Subdomain
    Middleware->>Config: Check Rewrite Rules
    Config->>Middleware: Rewrite to /api/health
    Middleware->>API: Forward to /api/health
    API->>API: Process Request
    API-->>Client: JSON Response
```

## Configuration

### Middleware (`src/middleware.ts`)

The middleware detects API subdomain requests and rewrites them to the appropriate API route:

```typescript
// Detects: api.newnetwork.cc, api.localhost, etc.
// Rewrites: api.newnetwork.cc/health -> /api/health
```

### Next.js Config (`next.config.ts`)

The Next.js configuration includes:
- **Rewrites**: Routes API subdomain requests to `/api/*` paths
- **Headers**: Adds CORS and security headers for API endpoints

## Supported Endpoints

### Health Check

- **URL**: `https://api.newnetwork.cc/health` or `http://api.localhost:3000/health`
- **Method**: `GET`, `HEAD`
- **Response**: JSON with health status, uptime, memory usage, etc.

### Example Request

```bash
# Using API subdomain
curl https://api.newnetwork.cc/health

# Using regular domain (also works)
curl https://newnetwork.cc/api/health
```

### Example Response

```json
{
  "status": "healthy",
  "timestamp": "2024-01-17T09:00:00.000Z",
  "uptime": 3600,
  "environment": "production",
  "version": "1.0.0",
  "service": "newnetwork.cc",
  "checks": {
    "server": "ok",
    "memory": {
      "used": 45,
      "total": 128,
      "unit": "MB"
    },
    "uptime": 3600
  }
}
```

## Development Setup

### Local Development

For local development, you can use:

1. **Direct API route**: `http://localhost:3000/api/health`
2. **API subdomain (with hosts file)**: Add to `/etc/hosts`:
   ```
   127.0.0.1 api.localhost
   ```
   Then access: `http://api.localhost:3000/health`

### Environment Variables

Configure the following in `.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For production:

```env
NEXT_PUBLIC_APP_URL=https://newnetwork.cc
```

## DNS Configuration

For production, configure DNS records:

```
api.newnetwork.cc  A  <your-server-ip>
api.newnetwork.cc  CNAME  newnetwork.cc
```

## CORS Configuration

The API endpoints include CORS headers configured in `next.config.ts`:

- **Access-Control-Allow-Origin**: Set from `NEXT_PUBLIC_APP_URL`
- **Access-Control-Allow-Methods**: GET, POST, PUT, DELETE, OPTIONS, HEAD
- **Access-Control-Allow-Headers**: Content-Type, Authorization

## Testing

Run the health check tests:

```bash
npm test __tests__/api/health.test.ts
```

Or run all tests:

```bash
npm test
```

## Troubleshooting

### Subdomain Not Working

1. Check DNS configuration
2. Verify middleware is running (check logs)
3. Ensure `next.config.ts` rewrites are configured
4. Check browser console for CORS errors

### CORS Issues

1. Verify `NEXT_PUBLIC_APP_URL` is set correctly
2. Check that headers are being set in `next.config.ts`
3. Ensure the origin matches the configured URL

### Health Check Returns 503

1. Check application logs for errors
2. Verify the service is running
3. Check system resources (memory, CPU)
4. Review health check endpoint code
