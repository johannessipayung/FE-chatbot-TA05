import { NextResponse } from 'next/server';

const AI_URL = process.env.FASTAPI_AI || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const resp = await fetch(`${AI_URL.replace(/\/+$/, '')}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        document_id: body.document_id,
        question: body.question,
      }),
    });

    const data = await resp.json().catch(() => null);

    if (!resp.ok) {
      return NextResponse.json(
        data ?? { error: 'Gagal mendapatkan jawaban' },
        { status: resp.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal menghubungi server AI' }, { status: 500 });
  }
}
