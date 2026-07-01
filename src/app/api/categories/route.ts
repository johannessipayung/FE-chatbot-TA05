import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function GET(req: Request) {
  try {
    const response = await fetch(`${API_URL.replace(/\/+$/, '')}/categories`, {
      cache: 'no-store',
      headers: getCookieHeader(req),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch categories' },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
