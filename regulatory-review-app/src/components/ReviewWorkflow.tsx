import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import type { Rule } from '../data/sampleRules';
import { analyzeRule, normalizeAnalysisResult } from '../utils/aiAnalysis';
import type { AIAnalysisResult } from '../utils/aiAnalysis';
import AIAnalysisPanel from './AIAnalysisPanel';
import HumanReviewPanel from './HumanReviewPanel';

interface ReviewWorkflowProps {
  rules: Rule[];
  onDecisionFinalized: (ruleId: string, decision: 'approved' | 'rejected' | 'needs_review') => void;
}

export default function ReviewWorkflow({ rules, onDecisionFinalized }: ReviewWorkflowProps) {
  const { ruleId } = useParams<{ ruleId: string }>();
  const navigate = useNavigate();

  const rule: Rule | undefined = rules.find((r) => r.id === ruleId);

  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ruleId) return;
    const existing = localStorage.getItem(`decision_cache_v1_${ruleId}`);
    if (existing) {
      navigate(`/decision/${ruleId}`, { replace: true });
      return;
    }
  }, [ruleId, navigate]);

  useEffect(() => {
    if (!rule) return;
    let cancelled = false;
    setError(null);

    // Check localStorage cache first
    const cacheKey = `analysis_cache_v2_${rule.id}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        const normalized = normalizeAnalysisResult(JSON.parse(cached) as Record<string, unknown>);
        localStorage.setItem(cacheKey, JSON.stringify(normalized));
        setAnalysis(normalized);
        setLoading(false);
        return;
      } catch {
        localStorage.removeItem(cacheKey);
      }
    }

    setAnalysis(null);
    setLoading(true);

    analyzeRule(rule.id, rule.ruleText, rule.insurerRationale, rule.category, rule.insurer, rule.dateSubmitted)
      .then((result) => {
        if (!cancelled) {
          setAnalysis(result);
          localStorage.setItem(`analysis_cache_v2_${rule.id}`, JSON.stringify(result));
          setLoading(false);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setError(err.message || 'Unknown error');
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [rule?.id]);

  function handleFinalize(decision: 'APPROVE' | 'REJECT' | 'REQUEST_MORE_INFO', notes: string) {
    if (!rule) return;
    const statusMap = {
      APPROVE: 'approved' as const,
      REJECT: 'rejected' as const,
      REQUEST_MORE_INFO: 'needs_review' as const
    };
    const decisionDate = new Date().toISOString().split('T')[0];
    const decisionRecord = { rule, analysis, finalDecision: decision, analystNotes: notes, decisionDate };
    localStorage.setItem(`decision_cache_v1_${rule.id}`, JSON.stringify(decisionRecord));
    onDecisionFinalized(rule.id, statusMap[decision]);
    navigate(`/decision/${rule.id}`, { state: decisionRecord });
  }

  if (!rule) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-sm">Rule not found: {ruleId}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-blue-600 text-sm hover:underline"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-md shrink-0">
        <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-blue-200 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </button>
          <span className="text-blue-400">|</span>
          <div>
            <h1 className="text-base font-semibold leading-tight">Rule Review: {rule.id}</h1>
            <p className="text-blue-200 text-xs">{rule.insurer} · {rule.category}</p>
          </div>
        </div>
      </header>

      {/* 3-column grid */}
      <div className="flex-1 max-w-screen-2xl mx-auto w-full px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">

        {/* LEFT: Rule Details */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 space-y-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
            <FileText className="w-4 h-4" /> Rule Details
          </h2>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs font-medium text-gray-500 uppercase">Rule ID</dt>
              <dd className="font-mono font-semibold text-blue-700 mt-0.5">{rule.id}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-500 uppercase">Insurer</dt>
              <dd className="text-gray-800 mt-0.5">{rule.insurer}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-500 uppercase">Date Submitted</dt>
              <dd className="text-gray-800 mt-0.5">{rule.dateSubmitted}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-500 uppercase">Category</dt>
              <dd className="text-gray-800 mt-0.5">{rule.category}</dd>
            </div>
          </dl>

          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Proposed Rule</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3 text-sm text-blue-900 leading-relaxed">
              {rule.ruleText}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Insurer's Rationale</h3>
            <div className="bg-gray-50 border border-gray-200 rounded-md p-3 text-sm text-gray-700 leading-relaxed">
              {rule.insurerRationale}
            </div>
          </div>
        </div>

        {/* CENTER: AI Analysis */}
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide px-1 mb-3">
            AI Analysis
          </h2>
          <AIAnalysisPanel analysis={analysis} loading={loading} error={error} rule={rule} />
        </div>

        {/* RIGHT: Human Review */}
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide px-1 mb-3">
            Analyst Review
          </h2>
          <HumanReviewPanel analysis={analysis} onFinalize={handleFinalize} />
        </div>
      </div>
    </div>
  );
}
