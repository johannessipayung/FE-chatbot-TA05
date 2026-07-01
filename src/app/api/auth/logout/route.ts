import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

export async function POST(req: Request) {
  try {
    const resp = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      // forward incoming cookies if needed
      headers: {
        cookie: req.headers.get('cookie') || '',
      },
    });

    const data = await resp.json().catch(() => ({}));

    // forward set-cookie to client to clear cookie
    const setCookie = resp.headers.get('set-cookie');

    const headers: Record<string,string> = {};
    if (setCookie) headers['set-cookie'] = setCookie;

    return NextResponse.json(data, { status: resp.status, headers });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
  }
}
