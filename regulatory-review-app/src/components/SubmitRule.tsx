import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, FileText } from 'lucide-react';
import type { Rule } from '../data/sampleRules';

interface SubmitRuleProps {
  onSubmit: (rule: Omit<Rule, 'id' | 'status'>) => string;
}

const CATEGORIES = [
  'Driving Record',
  'Demographic',
  'Vehicle Use',
  'Claims History',
  'Licensing',
  'Payment History',
  'Behavioural',
  'Legal / Driving Record',
  'Legal / Compliance',
  'Financial / Demographic',
  'Behavioural / Legal',
  'Other',
];

export default function SubmitRule({ onSubmit }: SubmitRuleProps) {
  const navigate = useNavigate();
  const [insurer, setInsurer] = useState('');
  const [category, setCategory] = useState('');
  const [ruleText, setRuleText] = useState('');
  const [rationale, setRationale] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [newId, setNewId] = useState('');

  const canSubmit = insurer.trim() && category && ruleText.trim() && rationale.trim();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const id = onSubmit({
      insurer: insurer.trim(),
      category,
      ruleText: ruleText.trim(),
      insurerRationale: rationale.trim(),
      dateSubmitted: new Date().toISOString().split('T')[0],
    });
    setNewId(id);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-7 h-7 text-green-600" />
          </div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Rule Submitted</h2>
          <p className="text-sm text-gray-500 mb-1">
            Rule <span className="font-mono font-semibold text-blue-700">{newId}</span> has been added to the review queue.
          </p>
          <p className="text-xs text-gray-400 mb-6">Status: Pending — awaiting AI analysis and analyst review.</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-md hover:bg-blue-700 transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => navigate(`/review/${newId}`)}
              className="px-4 py-2 border border-gray-300 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Review Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-700 text-white shadow-md">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-blue-200 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </button>
          <span className="text-blue-400">|</span>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <h1 className="text-base font-semibold">File a Proposed Decline Rule</h1>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-800">
          <p className="font-semibold mb-1">Filing Requirements</p>
          <p className="text-xs leading-relaxed">
            All proposed underwriting decline rules require FSRA approval under Ontario's Take All Comers Rule.
            Provide the exact rule text and actuarial or risk-based rationale. Vague, discriminatory, or
            non-risk-relevant rules will be flagged for rejection.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 space-y-5">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Insurer Information</h2>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Insurer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={insurer}
                onChange={(e) => setInsurer(e.target.value)}
                placeholder="e.g. Lakefield Mutual Insurance"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Rule Category <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">Select a category...</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 space-y-5">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Rule Details</h2>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Proposed Rule Text <span className="text-red-500">*</span>
              </label>
              <textarea
                value={ruleText}
                onChange={(e) => setRuleText(e.target.value)}
                rows={4}
                placeholder="e.g. Decline to insure any applicant who has had their licence suspended for impaired driving within the preceding 5 years."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-400 mt-1">Write the exact rule as it would appear in the policy filing. Be specific about thresholds and timeframes.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Insurer's Rationale <span className="text-red-500">*</span>
              </label>
              <textarea
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                rows={5}
                placeholder="Provide actuarial or risk-based justification. Include data, loss ratios, or industry precedent where available."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-400 mt-1">Demonstrate a clear link between the criterion and insurance risk. Vague rationale will be flagged.</p>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-2.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                canSubmit
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
              Submit for Review
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
