import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    const resp = await fetch(`${API_URL.replace(/\/+$/, '')}/chat/session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getCookieHeader(req),
      },
      body: JSON.stringify(body ?? {}),
    });

    const data = await resp.json().catch(() => null);

    if (!resp.ok) {
      return NextResponse.json(data ?? { error: 'Failed to create chat session' }, { status: resp.status });
    }

    return NextResponse.json(data, { status: resp.status });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create chat session' }, { status: 500 });
  }
}
