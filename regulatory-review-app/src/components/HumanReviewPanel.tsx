import { useState } from 'react';
import { Bot, User, AlertTriangle, ChevronDown } from 'lucide-react';
import type { AIAnalysisResult } from '../utils/aiAnalysis';

type FinalDecision = 'APPROVE' | 'REJECT' | 'REQUEST_MORE_INFO';

interface HumanReviewPanelProps {
  analysis: AIAnalysisResult | null;
  onFinalize: (decision: FinalDecision, notes: string) => void;
}

const DECISION_OPTIONS: Array<{ value: string; label: string }> = [
  { value: '', label: 'Select a decision...' },
  { value: 'AI_RECOMMENDATION', label: 'Accept AI Recommendation' },
  { value: 'APPROVE', label: 'Approve' },
  { value: 'REJECT', label: 'Reject' },
  { value: 'REQUEST_MORE_INFO', label: 'Request More Information' }
];

function decisionColor(decision: string) {
  if (decision === 'APPROVE') return 'text-green-700 bg-green-50 border-green-200';
  if (decision === 'REJECT') return 'text-red-700 bg-red-50 border-red-200';
  return 'text-yellow-700 bg-yellow-50 border-yellow-200';
}

function confidenceColor(confidence: string) {
  if (confidence === 'High') return 'text-green-600';
  if (confidence === 'Low') return 'text-red-600';
  return 'text-yellow-600';
}

export default function HumanReviewPanel({ analysis, onFinalize }: HumanReviewPanelProps) {
  const [selectedDecision, setSelectedDecision] = useState('');
  const [notes, setNotes] = useState('');

  const aiDecision = analysis?.recommendation.decision;

  const resolvedDecision: FinalDecision | null =
    selectedDecision === 'AI_RECOMMENDATION'
      ? (aiDecision ?? null)
      : (selectedDecision as FinalDecision) || null;

  const isOverride =
    resolvedDecision !== null &&
    aiDecision !== undefined &&
    resolvedDecision !== aiDecision;

  const canFinalize = resolvedDecision !== null && (!isOverride || notes.trim().length > 0);

  function handleFinalize() {
    if (!resolvedDecision) return;
    onFinalize(resolvedDecision, notes);
  }

  if (!analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400 text-center px-4">
        <User className="w-8 h-8 mb-3" />
        <p className="text-sm">Analyst controls will appear after AI analysis completes.</p>
      </div>
    );
  }

  const { recommendation } = analysis;

  return (
    <div className="space-y-4">
      {/* AI Recommendation */}
      <div className={`border rounded-lg p-4 shadow-sm ${decisionColor(recommendation.decision)}`}>
        <h3 className="text-sm font-semibold uppercase tracking-wide mb-3 flex items-center gap-2">
          <Bot className="w-4 h-4" /> AI Recommendation
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="font-medium">Decision:</span>
            <span className="font-bold text-base">
              {recommendation.decision.replace(/_/g, ' ')}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Confidence:</span>
            <span className={`font-semibold ${confidenceColor(recommendation.confidence)}`}>
              {recommendation.confidence}
            </span>
          </div>
          <div>
            <p className="font-medium mb-1">Reasoning:</p>
            <p className="text-xs leading-relaxed opacity-90">{recommendation.reasoning}</p>
          </div>
          <div>
            <p className="font-medium mb-1">Next Steps:</p>
            <p className="text-xs leading-relaxed opacity-90">{recommendation.next_steps}</p>
          </div>
        </div>
      </div>

      {/* Analyst Decision */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2">
          <User className="w-4 h-4" /> Analyst Decision
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Decision</label>
            <div className="relative">
              <select
                value={selectedDecision}
                onChange={(e) => setSelectedDecision(e.target.value)}
                className="w-full appearance-none pl-3 pr-8 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                {DECISION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Override warning */}
          {isOverride && (
            <div className="flex items-start gap-2 bg-orange-50 border border-orange-200 rounded-md p-3">
              <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <p className="text-xs text-orange-700">
                Your decision differs from the AI recommendation ({aiDecision?.replace(/_/g, ' ')}). Please document your reasoning in the notes below.
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Analyst Notes {isOverride && <span className="text-orange-600">(required for override)</span>}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Enter your analysis, reasoning, or any additional context..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={handleFinalize}
            disabled={!canFinalize}
            className={`w-full py-2.5 px-4 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
              canFinalize
                ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Finalize Decision
          </button>
        </div>
      </div>
    </div>
  );
}
