import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Send, RefreshCw, Home, AlertCircle } from 'lucide-react';
import { sendChatMessage, type ChatMessage as ChatMessageType } from '../utils/chatApi';
import ChatMessage from '../components/ChatMessage';
import ChatStarters from '../components/ChatStarters';

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuery, setLastFailedQuery] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendQuery = useCallback(
    async (userQuery: string, history: ChatMessageType[]) => {
      setLoading(true);
      setError(null);
      setLastFailedQuery(null);

      const withUser: ChatMessageType[] = [...history, { role: 'user', content: userQuery }];
      setMessages(withUser);

      try {
        const reply = await sendChatMessage(withUser, userQuery);
        setMessages([...withUser, { role: 'assistant', content: reply }]);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Something went wrong.';
        setError(message);
        setLastFailedQuery(userQuery);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSend = useCallback(() => {
    const text = draft.trim();
    if (!text || loading) return;
    setDraft('');
    void sendQuery(text, messages);
  }, [draft, loading, messages, sendQuery]);

  const handleStarter = useCallback(
    (question: string) => {
      if (loading) return;
      void sendQuery(question, messages);
    },
    [loading, messages, sendQuery]
  );

  const handleRetry = useCallback(() => {
    if (!lastFailedQuery || loading) return;
    const trimmed = messages.slice(0, -1);
    void sendQuery(lastFailedQuery, trimmed);
  }, [lastFailedQuery, loading, messages, sendQuery]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleNewConversation = useCallback(() => {
    setMessages([]);
    setError(null);
    setLastFailedQuery(null);
    setDraft('');
    textareaRef.current?.focus();
  }, []);

  const showWelcome = messages.length === 0 && !loading;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-blue-700 text-white shadow-md flex-shrink-0">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" />
            <div>
              <h1 className="text-lg font-semibold leading-tight">
                Regulatory Knowledge Assistant
              </h1>
              <p className="text-blue-200 text-xs">Auto Insurance Decline Rules — Academic Prototype</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleNewConversation}
              disabled={messages.length === 0 && !error}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              New Conversation
            </button>
            <Link
              to="/"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-blue-600 hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700"
            >
              <Home className="w-3.5 h-3.5" />
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto">
        {showWelcome ? (
          <ChatStarters onSelect={handleStarter} disabled={loading} />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}
            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-blue-700" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1 items-center h-5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            )}
            {error && (
              <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-red-800">Something went wrong</p>
                  <p className="text-xs text-red-700 mt-1 break-words">{error}</p>
                  {lastFailedQuery && (
                    <button
                      onClick={handleRetry}
                      disabled={loading}
                      className="mt-2 px-3 py-1 text-xs font-medium rounded-md bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-50"
                    >
                      Retry
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 flex-shrink-0">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-end gap-2">
            <textarea
              ref={textareaRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question about the evaluation framework, a precedent rule, or the review process..."
              rows={1}
              className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 max-h-40"
              style={{ minHeight: '42px' }}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !draft.trim()}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            Enter to send · Shift+Enter for new line · Educational tool only — final decisions remain with human analysts
          </p>
        </div>
      </footer>
    </div>
  );
}
