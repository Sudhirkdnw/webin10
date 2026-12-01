import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function getBackendCandidates() {
  return [
    process.env.API_INTERNAL_URL,
    'http://127.0.0.1:4000/api/v1',
    process.env.NEXT_PUBLIC_API_URL,
  ].filter(Boolean) as string[];
}

export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization');
  const errors: string[] = [];

  for (const base of getBackendCandidates()) {
    const cleanBase = base.replace(/\/+$/, '');
    try {
      const res = await fetch(`${cleanBase}/super-admin/cms/landing`, {
        headers: auth ? { Authorization: auth } : {},
        cache: 'no-store',
      });
      const text = await res.text();
      let json: any = null;
      try {
        json = JSON.parse(text);
      } catch {
        json = { message: text };
      }

      if (res.ok || (res.status >= 400 && res.status < 500 && res.status !== 404)) {
        return NextResponse.json(json, { status: res.status });
      }
      errors.push(`${cleanBase} -> HTTP ${res.status}: ${json?.error?.message || json?.message || 'Error'}`);
    } catch (err: any) {
      errors.push(`${cleanBase} -> ${err.message || 'Fetch error'}`);
    }
  }

  return NextResponse.json(
    { success: false, error: errors.join(' | ') || 'Backend CMS endpoint unreachable' },
    { status: 502 },
  );
}
