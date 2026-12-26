import { SYSTEM_PROMPT } from './chat-config.ts';

/** Model gratis dan tetap: pengunjung tidak boleh memilih model yang dibayar pemilik kunci. */
export const CHAT_MODEL = 'openrouter/free';

const MAX_PESAN = 10;
const MAX_HURUF = 1000;

type Pesan = { role: 'system' | 'user' | 'assistant'; content: string };

function pesanSah(m: unknown): m is Pesan {
  if (typeof m !== 'object' || m === null) return false;
  const { role, content } = m as Record<string, unknown>;
  return (role === 'user' || role === 'assistant') && typeof content === 'string' && content.trim() !== '';
}

/** Menyusun permintaan ke OpenRouter dari masukan pengunjung. Null berarti masukan tidak sah. */
export function buildChatBody(input: unknown) {
  const mentah = (input as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(mentah)) return null;
  const messages = mentah
    .filter(pesanSah)
    .slice(-MAX_PESAN)
    .map(({ role, content }) => ({ role, content: content.slice(0, MAX_HURUF) }));
  if (messages.length === 0) return null;
  return {
    model: CHAT_MODEL,
    messages: [{ role: 'system' as const, content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 1024,
    temperature: 0.7,
  };
}
