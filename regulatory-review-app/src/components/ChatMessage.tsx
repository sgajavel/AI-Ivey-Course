import { Link } from 'react-router-dom';
import { Shield, User } from 'lucide-react';
import { sampleRules } from '../data/sampleRules';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

// Rules reviewable in Component 1's dashboard — DR-XXX mentions that match this
// set become clickable links to /review/DR-XXX.
const DASHBOARD_RULE_IDS = new Set(sampleRules.map((r) => r.id));

// Splits a text string into plain text segments and DR-XXX matches so we can
// render them with mixed inline elements (the matching IDs become <Link>s).
function renderWithRuleLinks(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\bDR-\d{3}\b/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    const id = match[0];
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (DASHBOARD_RULE_IDS.has(id)) {
      parts.push(
        <Link
          key={`link-${key++}`}
          to={`/review/${id}`}
          className="font-mono font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2"
        >
          {id}
        </Link>
      );
    } else {
      parts.push(
        <span key={`id-${key++}`} className="font-mono font-medium text-gray-800">
          {id}
        </span>
      );
    }
    lastIndex = match.index + id.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

// Render a single line segment with inline bold (**text**). Callers handle
// line breaks and bullet structure.
function renderInline(line: string, baseKey: string): React.ReactNode[] {
  const boldRegex = /\*\*([^*]+)\*\*/g;
  const out: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = boldRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      out.push(
        <span key={`${baseKey}-t-${key++}`}>
          {renderWithRuleLinks(line.slice(lastIndex, match.index))}
        </span>
      );
    }
    out.push(
      <strong key={`${baseKey}-b-${key++}`}>
        {renderWithRuleLinks(match[1])}
      </strong>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < line.length) {
    out.push(
      <span key={`${baseKey}-t-${key++}`}>
        {renderWithRuleLinks(line.slice(lastIndex))}
      </span>
    );
  }
  return out;
}

// Minimal markdown-ish renderer: preserves paragraph breaks, bullet lists
// (lines starting with "- " or "* "), and inline bold. Full markdown is
// overkill for this chatbot.
function renderContent(text: string): React.ReactNode {
  const blocks = text.split(/\n\n+/);
  return blocks.map((block, bi) => {
    const lines = block.split('\n');
    const isList = lines.every((l) => /^\s*[-*]\s+/.test(l));
    if (isList) {
      return (
        <ul key={`bl-${bi}`} className="list-disc pl-5 space-y-1 my-1">
          {lines.map((line, li) => (
            <li key={`li-${bi}-${li}`}>
              {renderInline(line.replace(/^\s*[-*]\s+/, ''), `li-${bi}-${li}`)}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={`bl-${bi}`} className="my-1 first:mt-0 last:mb-0">
        {lines.map((line, li) => (
          <span key={`ln-${bi}-${li}`}>
            {renderInline(line, `ln-${bi}-${li}`)}
            {li < lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
  });
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Shield className="w-4 h-4 text-blue-700" />
        </div>
      )}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-sm'
            : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm'
        }`}
      >
        {isUser ? <span className="whitespace-pre-wrap">{content}</span> : renderContent(content)}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center flex-shrink-0">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
}
