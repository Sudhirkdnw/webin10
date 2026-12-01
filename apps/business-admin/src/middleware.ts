import { NextRequest, NextResponse } from 'next/server';

const BLOCKED_PROBE_PREFIXES = ['/.env', '/.git', '/wp-', '/xmlrpc.php', '/cgi-bin', '/phpmyadmin'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lowerPath = pathname.toLowerCase();

  // Reject automated vulnerability scanner paths immediately
  if (
    BLOCKED_PROBE_PREFIXES.some((prefix) => lowerPath.startsWith(prefix)) ||
    lowerPath.endsWith('.php')
  ) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // Block invalid/scanner Next.js Server Action probes (e.g. `Next-Action: x`) cleanly before app-render throws
  if (request.headers.has('next-action')) {
    return NextResponse.json(
      { success: false, error: 'Server Actions are not enabled on this endpoint.' },
      { status: 400 },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|opengraph-image).*)'],
};
