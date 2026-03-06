// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  // Define routes that require specific roles
  const adminRoutes = ['/admin'];
  const staffRoutes = ['/staff'];
  const studentRoutes = ['/parent'];

  const path = req.nextUrl.pathname;

  // Get the JWT token from NextAuth
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Redirect if not logged in
  if (!token) {
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  // Check roles for protected routes
  if (adminRoutes.some((route) => path.startsWith(route)) && token.role !== 'admin') {
    return NextResponse.redirect(new URL('/403', req.url));
  }

  if (staffRoutes.some((route) => path.startsWith(route)) && token.role !== 'staff') {
    return NextResponse.redirect(new URL('/403', req.url));
  }

  if (studentRoutes.some((route) => path.startsWith(route)) && token.role !== 'parent') {
    return NextResponse.redirect(new URL('/403', req.url));
  }

  // Allow request if role matches
  return NextResponse.next();
}

// Apply middleware only to specific paths
export const config = {
  matcher: ['/admin/:path*', '/staff/:path*', '/parent/:path*'],
};
