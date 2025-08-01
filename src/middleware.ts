import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)', '/app(.*)']);
const isPublicRoute = createRouteMatcher(['/dashboard/login', '/api(.*)']);

export default clerkMiddleware(async (auth, req: NextRequest) => {
  const { userId } = await auth();
  
  // If user is authenticated and trying to access landing page, redirect to /app
  if (userId && req.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/app', req.url));
  }
  
  // If user is authenticated and trying to access dashboard login, redirect to dashboard overview
  if (userId && req.nextUrl.pathname === '/dashboard/login') {
    return NextResponse.redirect(new URL('/dashboard/overview', req.url));
  }
  
  // If user is NOT authenticated and trying to access /app, redirect to landing page
  if (!userId && req.nextUrl.pathname === '/app') {
    return NextResponse.redirect(new URL('/', req.url));
  }
  
  // If user is NOT authenticated and trying to access /dashboard, redirect to landing page
  if (!userId && req.nextUrl.pathname === '/dashboard') {
    return NextResponse.redirect(new URL('/', req.url));
  }
  
  // If user is authenticated and trying to access /dashboard (root), redirect to /dashboard/overview
  if (userId && req.nextUrl.pathname === '/dashboard') {
    return NextResponse.redirect(new URL('/dashboard/overview', req.url));
  }
  
  // Protect /app and /dashboard routes, but allow public routes
  if (isProtectedRoute(req) && !isPublicRoute(req)) {
    await auth.protect();
  }
});
export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)'
  ]
};
