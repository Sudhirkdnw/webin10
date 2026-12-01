import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const candidates = [
    process.env.API_INTERNAL_URL,
    'http://127.0.0.1:4000/api/v1',
    process.env.NEXT_PUBLIC_API_URL,
  ].filter(Boolean) as string[];

  const errors: string[] = [];

  for (const base of candidates) {
    const cleanBase = base.replace(/\/+$/, '');
    try {
      const res = await fetch(`${cleanBase}/public/cms/landing`, {
        cache: 'no-store',
      });
      const text = await res.text();
      let json: any = null;
      try {
        json = JSON.parse(text);
      } catch {
        json = { message: text };
      }
      if (res.ok) {
        return NextResponse.json(json, { status: 200 });
      }
      errors.push(`${cleanBase} -> HTTP ${res.status}: ${json?.error?.message || json?.message || 'Error'}`);
    } catch (err: any) {
      errors.push(`${cleanBase} -> ${err.message || 'Fetch failed'}`);
    }
  }

  return NextResponse.json(
    { success: false, error: errors.join(' | ') || 'Backend CMS endpoint unreachable' },
    { status: 502 },
  );
}
