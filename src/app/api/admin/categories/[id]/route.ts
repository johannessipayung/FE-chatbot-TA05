import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/categories/${id}`, {
      cache: 'no-store',
      headers: getCookieHeader(req),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil kategori' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await req.json();
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getCookieHeader(req) },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { message: 'Kategori berhasil diperbarui' }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal memperbarui kategori' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/categories/${id}`, {
      method: 'DELETE',
      headers: getCookieHeader(req),
    });
    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { message: 'Kategori berhasil dihapus' }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal menghapus kategori' }, { status: 500 });
  }
}
