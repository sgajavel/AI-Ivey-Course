import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle, XCircle, Info, ArrowLeft, RotateCcw, ClipboardCheck } from 'lucide-react';
import type { Rule } from '../data/sampleRules';
import type { AIAnalysisResult } from '../utils/aiAnalysis';

interface LocationState {
  rule: Rule;
  analysis: AIAnalysisResult | null;
  finalDecision: 'APPROVE' | 'REJECT' | 'REQUEST_MORE_INFO';
  analystNotes: string;
  decisionDate: string;
}

function DecisionIcon({ decision }: { decision: string }) {
  if (decision === 'APPROVE') return <CheckCircle className="w-8 h-8 text-green-600" />;
  if (decision === 'REJECT') return <XCircle className="w-8 h-8 text-red-600" />;
  return <Info className="w-8 h-8 text-yellow-600" />;
}

function decisionStyle(decision: string) {
  if (decision === 'APPROVE') return 'bg-green-50 border-green-200 text-green-800';
  if (decision === 'REJECT') return 'bg-red-50 border-red-200 text-red-800';
  return 'bg-yellow-50 border-yellow-200 text-yellow-800';
}

function decisionLabel(decision: string) {
  if (decision === 'APPROVE') return 'Approved';
  if (decision === 'REJECT') return 'Rejected';
  return 'Request More Information';
}

export default function DecisionOutput() {
  const location = useLocation();
  const navigate = useNavigate();
  const { ruleId } = useParams<{ ruleId: string }>();

  const navState = location.state as LocationState | null;
  const cached = !navState && ruleId
    ? (() => { try { const s = localStorage.getItem(`decision_cache_v1_${ruleId}`); return s ? JSON.parse(s) as LocationState : null; } catch { return null; } })()
    : null;
  const state = navState ?? cached;

  if (!state) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-sm">No decision data found for rule {ruleId}.</p>
          <button onClick={() => navigate('/')} className="mt-4 text-blue-600 text-sm hover:underline">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { rule, analysis, finalDecision, analystNotes, decisionDate } = state;
  const aiDecision = analysis?.recommendation.decision;
  const isOverride = aiDecision && finalDecision !== aiDecision;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-md">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-3">
          <ClipboardCheck className="w-6 h-6" />
          <div>
            <h1 className="text-base font-semibold leading-tight">Decision Finalized</h1>
            <p className="text-blue-200 text-xs">{rule.id} · {rule.insurer}</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-5">

        {/* Decision summary card */}
        <div className={`border rounded-xl p-6 shadow-sm flex items-start gap-4 ${decisionStyle(finalDecision)}`}>
          <DecisionIcon decision={finalDecision} />
          <div className="flex-1">
            <h2 className="text-lg font-bold">{decisionLabel(finalDecision)}</h2>
            <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              <div><span className="font-medium">Rule ID:</span> {rule.id}</div>
              <div><span className="font-medium">Insurer:</span> {rule.insurer}</div>
              <div><span className="font-medium">Category:</span> {rule.category}</div>
              <div><span className="font-medium">Decision Date:</span> {decisionDate}</div>
            </div>
          </div>
        </div>

        {/* Rule text */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Proposed Rule</h3>
          <p className="text-sm text-gray-800 leading-relaxed">{rule.ruleText}</p>
        </div>

        {/* Rationale / reasoning */}
        {analysis && (
          <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Decision Rationale</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{analysis.recommendation.reasoning}</p>
            {analystNotes && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Analyst Notes</p>
                <p className="text-sm text-gray-700 leading-relaxed">{analystNotes}</p>
              </div>
            )}
          </div>
        )}

        {/* Audit trail */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Audit Trail</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">AI Recommendation</span>
              <span className="font-medium text-gray-800">
                {aiDecision ? aiDecision.replace(/_/g, ' ') : 'N/A'}
              </span>
            </div>
            {aiDecision && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">AI Confidence</span>
                <span className="font-medium text-gray-800">{analysis?.recommendation.confidence}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Analyst Decision</span>
              <span className="font-medium text-gray-800">{finalDecision.replace(/_/g, ' ')}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Override</span>
              <span className={`font-medium ${isOverride ? 'text-orange-600' : 'text-gray-800'}`}>
                {isOverride ? 'Yes — analyst overrode AI' : 'No'}
              </span>
            </div>
            {analystNotes && (
              <div className="py-2">
                <p className="text-gray-500 mb-1">Analyst Notes</p>
                <p className="text-gray-800 bg-gray-50 border border-gray-200 rounded p-2 text-xs leading-relaxed">
                  {analystNotes}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Review Another Rule
          </button>
        </div>
      </main>
    </div>
  );
}
