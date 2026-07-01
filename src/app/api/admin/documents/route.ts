import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const query = url.search || '';
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/documents${query}`, {
      cache: 'no-store',
      headers: getCookieHeader(req),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil dokumen' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    // Upload to web backend: POST /documents/upload
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/documents/upload`, {
      method: 'POST',
      headers: getCookieHeader(req),
      body: formData,
    });

    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { message: 'Dokumen berhasil ditambahkan' }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal menambahkan dokumen' }, { status: 500 });
  }
}
