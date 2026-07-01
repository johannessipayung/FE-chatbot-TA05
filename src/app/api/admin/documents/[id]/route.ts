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
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/documents/${id}`, {
      cache: 'no-store',
      headers: getCookieHeader(req),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil dokumen' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const cookie = getCookieHeader(req);
    const contentType = req.headers.get('content-type') || '';
    let fetchOptions: RequestInit;

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      fetchOptions = {
        method: 'PUT',
        headers: cookie,
        body: formData,
      };
    } else {
      const body = await req.json();
      fetchOptions = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...cookie },
        body: JSON.stringify(body),
      };
    }

    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/documents/${id}`, fetchOptions);
    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { message: 'Dokumen berhasil diperbarui' }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal memperbarui dokumen' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/documents/${id}`, {
      method: 'DELETE',
      headers: getCookieHeader(req),
    });
    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { message: 'Dokumen berhasil dihapus' }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Gagal menghapus dokumen' }, { status: 500 });
  }
}
