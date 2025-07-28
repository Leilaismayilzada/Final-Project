import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwt } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'sjakajlisajsaljsahsg';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!token) {
      const loginURL = new URL('/login', req.nextUrl.origin);
      loginURL.searchParams.set('callback', req.nextUrl.pathname);
      return NextResponse.redirect(loginURL);
    }

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);

      if (decoded.role !== 'admin') {
        // redirect clients away from admin
        return NextResponse.redirect(new URL('/', req.nextUrl.origin));
      }
    } catch (err) {
      console.error('JWT verification failed:', err);
      return NextResponse.redirect(new URL('/login', req.nextUrl.origin));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
