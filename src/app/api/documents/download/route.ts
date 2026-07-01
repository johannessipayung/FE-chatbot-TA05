import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';
const BASE_API_URL = API_URL.replace(/\/+$/, '');

function resolveFileUrl(filePath: string) {
  if (/^https?:\/\//i.test(filePath)) {
    return filePath;
  }

  return `${BASE_API_URL}/${filePath.replace(/^\/+/, '')}`;
}

function getFileName(filePath: string) {
  try {
    return decodeURIComponent(filePath.split('/').filter(Boolean).pop() || 'document');
  } catch {
    return filePath.split('/').filter(Boolean).pop() || 'document';
  }
}

function getCookieHeader(req: Request): Record<string, string> {
  const cookie = req.headers.get('cookie') || '';
  return cookie ? { cookie } : {};
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const filePath = url.searchParams.get('filePath');

  if (!filePath) {
    return NextResponse.json({ error: 'filePath is required' }, { status: 400 });
  }

  try {
    const response = await fetch(resolveFileUrl(filePath), {
      cache: 'no-store',
      headers: getCookieHeader(request),
    });

    if (!response.ok || !response.body) {
      return NextResponse.json({ error: 'Failed to download file' }, { status: response.status || 500 });
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${getFileName(filePath)}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to download file' }, { status: 500 });
  }
}
