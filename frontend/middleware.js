// Next.js Middleware for route protection

import { NextResponse } from 'next/server';

// This function will be called for every request
export function middleware(request) {
  // Define protected routes
  const protectedPaths = ['/dashboard', '/profile'];
  const isProtectedPath = protectedPaths.some(path =>
    request.nextUrl.pathname.startsWith(path)
  );

  // Check if user is authenticated (has token in cookies/localStorage)
  // In a real app, you'd verify the JWT token here
  const token = request.cookies.get('todo_auth_token') ||
                request.headers.get('authorization')?.split(' ')[1];

  // If accessing protected route without auth
  if (isProtectedPath && !token) {
    // Redirect to sign-in page
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // Continue to the requested page
  return NextResponse.next();
}

// Specify which paths the middleware should run for
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};