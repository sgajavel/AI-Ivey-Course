export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatResponse {
  content: string;
}

/**
 * Send a chat turn to the local Express server (`/api/chat`, proxied by Vite).
 * The full conversation is replayed each turn — the server is stateless.
 */
export async function sendChatMessage(
  messages: ChatMessage[],
  userQuery: string
): Promise<string> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, userQuery }),
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const err = (await response.json()) as { error?: string };
      if (err.error) message = err.error;
    } catch {
      // Non-JSON error body — keep the status-based message.
    }
    throw new Error(message);
  }

  const data = (await response.json()) as ChatResponse;
  return data.content;
}
