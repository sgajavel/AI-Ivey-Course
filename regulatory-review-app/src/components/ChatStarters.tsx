import { MessageCircle } from 'lucide-react';

export const STARTER_QUESTIONS: string[] = [
  "What does 'actuarially sound' mean in the evaluation criteria?",
  'Show me examples of rules that were rejected for being discriminatory',
  'What information do I need to include in a rule submission?',
  'Why might a rule about prior accidents be approved but a rule about age be rejected?',
  'What are the 6 Fair Consumer Outcomes principles?',
];

interface ChatStartersProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export default function ChatStarters({ onSelect, disabled }: ChatStartersProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-6">
        <div className="flex items-start gap-3">
          <MessageCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              Regulatory Knowledge Assistant
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ask about FSRA's evaluation framework, the 6 Fair Consumer Outcomes, common
              rejection reasons, or how specific precedent rules (DR-001 to DR-100) would
              be evaluated. This tool is educational — it explains criteria and cites
              precedents but will not issue approve or reject decisions. Those stay with
              human analysts.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-3">
          Try asking
        </p>
        {STARTER_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => onSelect(q)}
            disabled={disabled}
            className="w-full text-left px-4 py-3 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg text-sm text-gray-700 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
