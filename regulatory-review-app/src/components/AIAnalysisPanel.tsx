import { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  ClipboardList,
  Flag
} from 'lucide-react';
import type { AIAnalysisResult, CriterionAssessment } from '../utils/aiAnalysis';
import { evaluationCriteria } from '../data/evaluationCriteria';

interface AIAnalysisPanelProps {
  analysis: AIAnalysisResult | null;
  loading: boolean;
  error: string | null;
}

function CriterionIcon({ status }: { status: CriterionAssessment['status'] }) {
  if (status === 'MEETS') return <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />;
  if (status === 'FAILS') return <XCircle className="w-5 h-5 text-red-600 shrink-0" />;
  return <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />;
}

function criterionBg(status: CriterionAssessment['status']) {
  if (status === 'MEETS') return 'bg-green-50 border-green-200';
  if (status === 'FAILS') return 'bg-red-50 border-red-200';
  return 'bg-yellow-50 border-yellow-200';
}

function criterionLabel(status: CriterionAssessment['status']) {
  if (status === 'MEETS') return <span className="text-green-700 font-semibold text-xs uppercase">Meets</span>;
  if (status === 'FAILS') return <span className="text-red-700 font-semibold text-xs uppercase">Fails</span>;
  return <span className="text-yellow-700 font-semibold text-xs uppercase">Needs Clarification</span>;
}

function severityColor(severity: 'High' | 'Medium' | 'Low') {
  if (severity === 'High') return 'bg-red-100 border-red-300 text-red-800';
  if (severity === 'Medium') return 'bg-yellow-100 border-yellow-300 text-yellow-800';
  return 'bg-blue-100 border-blue-300 text-blue-800';
}

function severityDot(severity: 'High' | 'Medium' | 'Low') {
  if (severity === 'High') return 'bg-red-500';
  if (severity === 'Medium') return 'bg-yellow-500';
  return 'bg-blue-500';
}

export default function AIAnalysisPanel({ analysis, loading, error }: AIAnalysisPanelProps) {
  const [similarOpen, setSimilarOpen] = useState(false);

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
            ? 'Open regulatory-review-app/.env and replace "your_api_key_here" with your Anthropic API key, then restart the dev server.'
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

  const { extracted_details, criterion_assessment, similar_rules, flagged_concerns } = analysis;

  return (
    <div className="space-y-4">
      {/* Extracted Details */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <ClipboardList className="w-4 h-4" /> Extracted Details
        </h3>
        <dl className="space-y-2 text-sm">
          {[
            { label: 'Who Affected', value: extracted_details.who_affected },
            { label: 'Conditions', value: extracted_details.conditions },
            { label: 'Category', value: extracted_details.category }
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs font-medium text-gray-500 uppercase">{label}</dt>
              <dd className="text-gray-800 mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Criteria Assessment */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
          Criteria Assessment
        </h3>
        <div className="space-y-2">
          {evaluationCriteria.map((criterion) => {
            const assessment = criterion_assessment[criterion.key as keyof typeof criterion_assessment];
            if (!assessment) return null;
            return (
              <div
                key={criterion.key}
                className={`border rounded-md p-3 ${criterionBg(assessment.status)}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <CriterionIcon status={assessment.status} />
                  <span className="text-sm font-medium text-gray-800">{criterion.name}</span>
                  <span className="ml-auto">{criterionLabel(assessment.status)}</span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">{assessment.reasoning}</p>
                {assessment.supporting_evidence && (
                  <p className="text-xs text-gray-500 mt-1 italic">{assessment.supporting_evidence}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Similar Rules (collapsible) */}
      {similar_rules.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => setSimilarOpen(!similarOpen)}
            className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="text-blue-600">🔍</span>
              Similar Rules ({similar_rules.length})
            </span>
            {similarOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {similarOpen && (
            <div className="px-4 pb-4 space-y-3 border-t border-gray-100">
              {similar_rules.map((rule, i) => (
                <div key={i} className="bg-gray-50 rounded-md p-3 text-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono font-semibold text-blue-700">{rule.rule_id}</span>
                    <span className="text-xs text-gray-500">
                      Similarity: {Math.round(rule.similarity_score * 100)}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-600"><span className="font-medium">Why similar:</span> {rule.why_similar}</p>
                  {rule.key_difference && (
                    <p className="text-xs text-gray-600 mt-0.5"><span className="font-medium">Key difference:</span> {rule.key_difference}</p>
                  )}
                  <p className="text-xs mt-1">
                    <span className="font-medium">Precedent outcome: </span>
                    <span className={rule.precedent_outcome.toLowerCase().includes('approved') ? 'text-green-700' : 'text-red-700'}>
                      {rule.precedent_outcome}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Flagged Concerns */}
      {flagged_concerns.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Flag className="w-4 h-4 text-red-500" /> Flagged Concerns
          </h3>
          <div className="space-y-2">
            {flagged_concerns.map((concern, i) => (
              <div key={i} className={`border rounded-md p-3 ${severityColor(concern.severity)}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${severityDot(concern.severity)}`} />
                  <span className="text-xs font-semibold uppercase">{concern.severity}</span>
                  <span className="text-xs font-medium">{concern.concern_type}</span>
                </div>
                <p className="text-xs leading-relaxed">{concern.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
