import { NextRequest } from 'next/server';

// Minimal middleware to satisfy Next.js requirements
// Authentication will be handled in individual pages/components

export default function middleware(request: NextRequest) {
  // Allow all requests to continue
  return undefined;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};