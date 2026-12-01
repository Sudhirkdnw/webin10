import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const candidates = [
    process.env.API_INTERNAL_URL,
    'http://127.0.0.1:4000/api/v1',
    process.env.NEXT_PUBLIC_API_URL,
  ].filter(Boolean) as string[];

  for (const base of candidates) {
    try {
      const cleanBase = base.replace(/\/+$/, '');
      const res = await fetch(`${cleanBase}/public/cms/landing`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        return NextResponse.json(json, { status: 200 });
      }
    } catch {
      // try next candidate
    }
  }

  return NextResponse.json(
    { success: false, error: 'Backend CMS endpoint unreachable' },
    { status: 502 },
  );
}
