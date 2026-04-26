import { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Loader2,
  AlertCircle,
  ClipboardList,
  Download,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type { AIAnalysisResult } from '../utils/aiAnalysis';
import type { Rule } from '../data/sampleRules';
import { evaluationCriteria } from '../data/evaluationCriteria';
import { generateAnalysisPdf } from '../utils/generatePdf';

interface AIAnalysisPanelProps {
  analysis: AIAnalysisResult | null;
  loading: boolean;
  error: string | null;
  rule?: Rule;
}

function StatusDot({ status }: { status: string }) {
  if (status === 'MEETS') return <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />;
  if (status === 'FAILS') return <XCircle className="w-4 h-4 text-red-600 shrink-0" />;
  return <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0" />;
}

function verdictStyle(decision: string) {
  if (decision === 'APPROVE') return { bg: 'bg-green-600', text: 'text-white', label: 'Approve' };
  if (decision === 'REJECT') return { bg: 'bg-red-600', text: 'text-white', label: 'Reject' };
  return { bg: 'bg-yellow-500', text: 'text-white', label: 'Request More Info' };
}

function confidenceColor(c: string) {
  if (c === 'High') return 'text-green-700 bg-green-50 border-green-200';
  if (c === 'Low') return 'text-red-700 bg-red-50 border-red-200';
  return 'text-yellow-700 bg-yellow-50 border-yellow-200';
}

function severityBadge(s: string) {
  if (s === 'High') return 'bg-red-100 text-red-800 border border-red-300';
  if (s === 'Medium') return 'bg-yellow-100 text-yellow-800 border border-yellow-300';
  return 'bg-blue-100 text-blue-800 border border-blue-300';
}

export default function AIAnalysisPanel({ analysis, loading, error, rule }: AIAnalysisPanelProps) {
  const [criteriaOpen, setCriteriaOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-3" />
        <p className="text-sm font-medium">Running AI analysis...</p>
        <p className="text-xs text-gray-400 mt-1">This may take 10–20 seconds</p>
      </div>
    );
  }

  if (error) {
    const isKeyMissing = error === 'ANTHROPIC_API_KEY_MISSING';
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center px-4">
        <AlertCircle className="w-8 h-8 text-red-500 mb-3" />
        <p className="text-sm font-semibold text-red-700">
          {isKeyMissing ? 'API Key Not Configured' : 'Analysis Failed'}
        </p>
        <p className="text-xs text-gray-500 mt-2 max-w-xs">
          {isKeyMissing
            ? 'Open .env and set VITE_ANTHROPIC_API_KEY, then restart the dev server.'
            : error}
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <ClipboardList className="w-8 h-8 mb-3" />
        <p className="text-sm">Select a rule to begin analysis</p>
      </div>
    );
  }

  const { criterion_assessment, flagged_concerns, recommendation } = analysis;
  const verdict = verdictStyle(recommendation.decision);
  const highConcerns = flagged_concerns.filter((c) => c.severity === 'High');
  const otherConcerns = flagged_concerns.filter((c) => c.severity !== 'High');

  return (
    <div className="space-y-4">

      {/* ── Level 1 violation banner ──────────────────────── */}
      {recommendation.level_1_violation && (
        <div className="bg-red-700 text-white rounded-lg px-5 py-3 flex items-start gap-3">
          <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold uppercase tracking-wide">Level 1 Violation — Full-Stop Refusal</p>
            <p className="text-xs mt-0.5 text-red-200">
              This rule fails basic legislative or human rights compliance. FSRA would not approve this rule regardless of other factors.
            </p>
          </div>
        </div>
      )}

      {/* ── Verdict card ─────────────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div className={`${verdict.bg} px-5 py-4 flex items-center justify-between`}>
          <div>
            <p className="text-xs font-semibold text-white/80 uppercase tracking-wide mb-0.5">AI Recommendation</p>
            <p className={`text-xl font-bold ${verdict.text}`}>{verdict.label}</p>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${confidenceColor(recommendation.confidence)}`}>
            {recommendation.confidence} confidence
          </span>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm text-gray-700 leading-relaxed">{recommendation.reasoning}</p>
          {recommendation.next_steps && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Next Steps</p>
              <p className="text-xs text-gray-600 leading-relaxed">{recommendation.next_steps}</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Criteria quick-scan ───────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <button
          onClick={() => setCriteriaOpen(!criteriaOpen)}
          className="w-full px-5 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-semibold text-gray-700">Criteria Overview</span>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {evaluationCriteria.map((c) => {
                const a = criterion_assessment[c.key as keyof typeof criterion_assessment];
                return <StatusDot key={c.key} status={a?.status ?? 'NEEDS_CLARIFICATION'} />;
              })}
            </div>
            {criteriaOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </div>
        </button>
        {criteriaOpen && (
          <div className="border-t border-gray-100 divide-y divide-gray-100">
            {evaluationCriteria.map((c) => {
              const a = criterion_assessment[c.key as keyof typeof criterion_assessment];
              if (!a) return null;
              return (
                <div key={c.key} className="px-5 py-3 flex items-start gap-3">
                  <StatusDot status={a.status} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">{c.name}</p>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{a.reasoning}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Flagged concerns ──────────────────────────────── */}
      {flagged_concerns.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
          <p className="text-sm font-semibold text-gray-700 mb-3">
            Flagged Concerns
            {highConcerns.length > 0 && (
              <span className="ml-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-full px-2 py-0.5">
                {highConcerns.length} high severity
              </span>
            )}
          </p>
          <div className="space-y-2">
            {[...highConcerns, ...otherConcerns].map((concern, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className={`mt-0.5 text-xs font-bold px-1.5 py-0.5 rounded shrink-0 ${severityBadge(concern.severity)}`}>
                  {concern.severity}
                </span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{concern.concern_type}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{concern.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PDF export ────────────────────────────────────── */}
      {rule && (
        <button
          onClick={() => generateAnalysisPdf(rule, analysis)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Full Analysis (PDF)
        </button>
      )}
    </div>
  );
}
