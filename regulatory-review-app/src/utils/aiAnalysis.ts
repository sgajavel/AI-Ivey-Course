export interface CriterionAssessment {
  status: 'MEETS' | 'FAILS' | 'NEEDS_CLARIFICATION';
  reasoning: string;
  supporting_evidence: string;
}

export interface SimilarRule {
  rule_id: string;
  similarity_score: number;
  why_similar: string;
  key_difference: string;
  precedent_outcome: string;
}

export interface FlaggedConcern {
  concern_type: 'Not Risk-Relevant' | 'Vague Language' | 'Copycat Rule' | 'Human Rights Violation' | 'Contrary to Legislation' | 'Discriminatory Impact' | 'Consumer Fairness' | 'Inconsistency';
  description: string;
  severity: 'High' | 'Medium' | 'Low';
}

export interface AIAnalysisResult {
  extracted_details: {
    who_affected: string;
    conditions: string;
    stated_rationale: string;
    category: string;
  };
  criterion_assessment: {
    legislative_compliance: CriterionAssessment;
    fair_consumer_outcomes: CriterionAssessment;
    actuarial_soundness: CriterionAssessment;
    clarity_specificity: CriterionAssessment;
    public_policy: CriterionAssessment;
  };
  similar_rules: SimilarRule[];
  flagged_concerns: FlaggedConcern[];
  recommendation: {
    decision: 'APPROVE' | 'REJECT' | 'REQUEST_MORE_INFO';
    confidence: 'High' | 'Medium' | 'Low';
    level_1_violation: boolean;
    reasoning: string;
    next_steps: string;
  };
}

const TOP_KEY_MAP: Record<string, string> = {
  EXTRACTED_DETAILS: 'extracted_details',
  CRITERION_ASSESSMENT: 'criterion_assessment',
  SIMILAR_RULES: 'similar_rules',
  FLAGGED_CONCERNS: 'flagged_concerns',
  RECOMMENDATION: 'recommendation',
};

export function normalizeAnalysisResult(raw: Record<string, unknown>): AIAnalysisResult {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    out[TOP_KEY_MAP[k] ?? k] = v;
  }
  return out as unknown as AIAnalysisResult;
}

export async function analyzeRule(
  ruleId: string,
  ruleText: string,
  insurerRationale: string,
  category: string,
  insurerName: string,
  dateSubmitted: string
): Promise<AIAnalysisResult> {
  const response = await fetch('/api/analyze-rule', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ruleId, ruleText, insurerRationale, category, insurerName, dateSubmitted }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      (errorData as { error?: string }).error || `API error: ${response.status}`
    );
  }

  const data = await response.json() as { content: string };
  const raw = JSON.parse(data.content) as Record<string, unknown>;
  return normalizeAnalysisResult(raw);
}
