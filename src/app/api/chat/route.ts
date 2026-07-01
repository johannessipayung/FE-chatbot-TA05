import { NextResponse } from 'next/server';

const API_URL = process.env.FASTAPI_AI || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get('content-type') || '';

    let body: unknown = null;

    if (contentType.includes('application/json')) {
      body = await req.json();
    } else {
      const rawBody = await req.text();

      if (!rawBody.trim()) {
        body = {};
      } else {
        try {
          body = JSON.parse(rawBody);
        } catch {
          body = { question: rawBody };
        }
      }
    }

    const payload = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;

    const question =
      typeof payload.question === 'string'
        ? payload.question
        : typeof payload.message === 'string'
          ? payload.message
          : typeof payload.prompt === 'string'
            ? payload.prompt
            : typeof payload.input === 'string'
              ? payload.input
              : Array.isArray(payload.messages) && payload.messages.length > 0
                ? typeof payload.messages[payload.messages.length - 1]?.content === 'string'
                  ? String(payload.messages[payload.messages.length - 1].content)
                  : ''
                : '';

    if (!question.trim()) {
      return NextResponse.json(
        {
          error: 'question is required',
          hint: 'Send JSON like { "question": "..." } or { "message": "..." }',
        },
        { status: 400 }
      );
    }

    const resp = await fetch(`${API_URL.replace(/\/+$/,'')}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    const data = await resp.json().catch(() => null);

    if (!resp.ok) {
      return NextResponse.json({ error: data?.detail || data || 'Upstream error' }, { status: resp.status });
    }

    return NextResponse.json(
      {
        response: data?.response ?? '',
      },
      { status: resp.status }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Chat proxy failed' }, { status: 500 });
  }
}
