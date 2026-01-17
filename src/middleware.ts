import { NextRequest, NextResponse } from 'next/server';

/**
 * Middleware configuration for handling API subdomain requests
 * Routes requests from api.* subdomain to /api/* paths
 * 
 * @param {NextRequest} request - The incoming request
 * @returns {NextResponse | void} Response or void to continue
 */
export function middleware(request: NextRequest): NextResponse | void {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  /**
   * Check if request is coming from API subdomain
   * Supports both 'api.newnetwork.cc' and 'api.localhost' for development
   */
  const isApiSubdomain = hostname.startsWith('api.') || 
                         hostname.startsWith('api.localhost') ||
                         hostname.includes('api.');

  // If request is from API subdomain and not already an API route
  if (isApiSubdomain && !pathname.startsWith('/api')) {
    /**
     * Rewrite the URL to include /api prefix
     * Example: api.newnetwork.cc/health -> /api/health
     */
    const url = request.nextUrl.clone();
    url.pathname = `/api${pathname}`;
    
    return NextResponse.rewrite(url);
  }

  // Allow the request to continue normally
  return NextResponse.next();
}

/**
 * Middleware matcher configuration
 * Specifies which routes the middleware should run on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
