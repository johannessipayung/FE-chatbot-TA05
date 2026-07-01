import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'http://127.0.0.1:8000';

export async function GET(req: Request) {
  try {
    // forward client's cookies to backend
    const cookie = req.headers.get('cookie') || '';

    const resp = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        cookie,
      },
    });

    const data = await resp.json();

    if (!resp.ok) {
      return NextResponse.json(data, { status: resp.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}
