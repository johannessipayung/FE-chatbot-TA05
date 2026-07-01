import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get('user_id');

    const upstreamBase = API_URL.replace(/\/+$/, '');
    const upstream = userId
      ? `${upstreamBase}/chat/sessions/${encodeURIComponent(userId)}`
      : `${upstreamBase}/chat/sessions`;

    const resp = await fetch(upstream, {
      method: 'GET',
      headers: getCookieHeader(req),
    });

    const data = await resp.json().catch(() => null);

    if (!resp.ok) {
      return NextResponse.json(data ?? { error: 'Failed to fetch sessions' }, { status: resp.status });
    }

    return NextResponse.json(data ?? [], { status: resp.status });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
  }
}
