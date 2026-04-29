import type { VercelRequest, VercelResponse } from '@vercel/node';
import Anthropic from '@anthropic-ai/sdk';
import { buildStaticSystemBlock, buildRetrievedBlock } from '../server/systemPrompt.js';
import { searchPrecedents } from '../server/precedentSearch.js';

const MODEL = 'claude-sonnet-4-6';
const MAX_TOKENS = 4000;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Cached per warm serverless instance — rebuilt on cold start
const STATIC_SYSTEM_BLOCK = buildStaticSystemBlock();

type ChatRole = 'user' | 'assistant';
interface ChatMessage {
  role: ChatRole;
  content: string;
}
interface ChatRequestBody {
  messages: ChatMessage[];
  userQuery: string;
}

function isChatBody(body: unknown): body is ChatRequestBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;
  if (typeof b.userQuery !== 'string' || !b.userQuery.trim()) return false;
  if (!Array.isArray(b.messages)) return false;
  return b.messages.every(
    (m) =>
      m &&
      typeof m === 'object' &&
      (m.role === 'user' || m.role === 'assistant') &&
      typeof m.content === 'string'
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  if (!isChatBody(req.body)) {
    res.status(400).json({ error: 'Invalid request body.' });
    return;
  }

  const { messages, userQuery } = req.body;

  try {
    const retrieved = searchPrecedents(userQuery, 5);

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: [
        {
          type: 'text',
          text: STATIC_SYSTEM_BLOCK,
          cache_control: { type: 'ephemeral' },
        },
        {
          type: 'text',
          text: buildRetrievedBlock(retrieved),
        },
      ],
      messages,
    });

    const firstText = response.content.find((block) => block.type === 'text');
    if (!firstText || firstText.type !== 'text') {
      res.status(500).json({ error: 'Model returned no text content.' });
      return;
    }

    const usage = response.usage as {
      cache_read_input_tokens?: number;
      cache_creation_input_tokens?: number;
      input_tokens?: number;
      output_tokens?: number;
    };
    console.log(
      `[chat] retrieved=${retrieved.map((r) => r.id).join(',')} | ` +
        `in=${usage.input_tokens ?? '?'} out=${usage.output_tokens ?? '?'} ` +
        `cache_read=${usage.cache_read_input_tokens ?? 0} ` +
        `cache_write=${usage.cache_creation_input_tokens ?? 0}`
    );

    res.json({ content: firstText.text });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[chat] error:', message);
    res.status(500).json({ error: message });
  }
}
