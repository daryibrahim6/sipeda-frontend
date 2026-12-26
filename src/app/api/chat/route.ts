import { NextResponse } from 'next/server';
import { buildChatBody } from '@/lib/chat-guard';
import { rateLimitMiddleware } from '@/lib/rate-limit';

export const runtime = 'nodejs'; // Use nodejs runtime

export async function POST(request: Request) {
  const rl = await rateLimitMiddleware({ maxRequests: 5, windowMs: 60_000 })(request);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: { message: `Terlalu banyak pesan. Coba lagi ${rl.retryAfter} detik lagi.` } },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } },
    );
  }

  try {
    const chatBody = buildChatBody(await request.json().catch(() => null));
    if (!chatBody) {
      return NextResponse.json({ error: { message: 'Pesan tidak sah.' } }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: { message: 'OpenRouter API Key is not configured on the server.' } },
        { status: 500 }
      );
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://sipeda.vercel.app',
        'X-Title': 'SIPEDA Donor Chatbot',
      },
      body: JSON.stringify(chatBody),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: { message: errData?.error?.message || `HTTP Error ${response.status}` } },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json(
      { error: { message } },
      { status: 500 }
    );
  }
}
