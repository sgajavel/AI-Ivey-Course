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
  return out as AIAnalysisResult;
}

export async function analyzeRule(
  ruleId: string,
  ruleText: string,
  insurerRationale: string,
  category: string,
  insurerName: string,
  dateSubmitted: string
): Promise<AIAnalysisResult> {
  const prompt = `ROLE: You are an expert regulatory analyst at FSRA (Financial Services Regulatory Authority of Ontario) evaluating proposed auto insurance underwriting decline rules. These rules are exceptions to Ontario's Take All Comers Rule, which requires insurers to accept all applicants unless an exception has been approved.

CONTEXT — PROPOSED RULE UNDER REVIEW:
Rule ID: ${ruleId}
Insurer: ${insurerName}
Date Submitted: ${dateSubmitted}
Proposed Rule: ${ruleText}
Insurer's Rationale: ${insurerRationale}
Category: ${category}

EVALUATION FRAMEWORK (4 LEVELS — evaluate all four):

LEVEL 1 — BASIC COMPLIANCE (Full-Stop if Failed)
Test against: Insurance Act, UDAP, Human Rights Code, Canadian Charter of Rights and Freedoms, FSRA guidance.
- Does it violate any protected grounds (race, ancestry, place of origin, colour, ethnic origin, citizenship, creed, sex, sexual orientation, gender identity, age, marital status, family status, disability, receipt of public assistance)?
- Does it constitute unfair discrimination or use a proxy for a protected characteristic?
- Does a substantially similar rule already exist at another Ontario insurer? (Copycat Rule concern)
IMPORTANT: Level 1 failure = full-stop refusal. Set level_1_violation: true if any Level 1 test fails.

LEVEL 2 — PRINCIPLES AND FAIR CONSUMER OUTCOMES
Test against FSRA's six fairness principles:
- Accurate Pricing and Underwriting: Is it based on relevant risk factors (driving behaviour, experience, distance, location, vehicle)?
- Absence of Unfair Discrimination/Bias/Proxies: Are criteria free from direct or indirect discrimination?
- Accessible Products and Coverages: Does it unfairly restrict access to mandatory auto insurance?
- Cost Mitigation: Does it prevent unnecessary costs from being passed to consumers?
- Balanced Profitability and Consumer Interests: Is it proportionate and fair?
- Clear Consumer Communications: Is the language clear and unambiguous?

LEVEL 3 — ACTUARIAL SOUNDNESS AND RISK RELEVANCE
- Is there a direct, demonstrable link to driver behaviour or claims exposure?
- Is the rule subjective or arbitrary? Could it be applied inconsistently?
- Are thresholds specific and measurable (not vague)?
- Has the insurer provided or implied actuarial support?

LEVEL 4 — PUBLIC POLICY FILTER
- As a consumer protection regulator, does this proposal seem appropriate?
- Could it create barriers for vulnerable populations (newcomers, low-income, disabled)?
- Does it conflict with broader consumer protection priorities?

REJECTION CATEGORIES (use these exact types for flagged concerns):
- "Not Risk-Relevant": criterion has no direct link to insurance risk
- "Vague Language": ambiguous terms that invite multiple interpretations
- "Copycat Rule": inappropriately references or duplicates another insurer's rule
- "Human Rights Violation": transgresses Human Rights Code or Charter
- "Contrary to Legislation": violates Insurance Act, UDAP, or FSRA guidance
- "Discriminatory Impact": would decline newly licensed drivers or drivers new to Canada

TASK — Provide structured JSON analysis:

1. EXTRACTED_DETAILS: { "who_affected", "conditions", "stated_rationale", "category" }

2. CRITERION_ASSESSMENT — for each of the five criteria below:
   { "status": "MEETS"|"FAILS"|"NEEDS_CLARIFICATION", "reasoning": "2-3 sentences", "supporting_evidence": "reference to legislation, principle, or precedent" }
   Criteria keys: "legislative_compliance", "fair_consumer_outcomes", "actuarial_soundness", "clarity_specificity", "public_policy"

3. SIMILAR_RULES — array of up to 3 comparable existing approved rules:
   { "rule_id": "DR-XXX", "similarity_score": 0.0-1.0, "why_similar", "key_difference", "precedent_outcome": "Approved"|"Rejected" }

4. FLAGGED_CONCERNS — array of specific issues:
   { "concern_type": (from the 6 rejection categories above), "description": "specific issue", "severity": "High"|"Medium"|"Low" }
   High severity = Level 1 violations. Medium = Level 2/3 issues. Low = Level 4 concerns.

5. RECOMMENDATION:
   { "decision": "APPROVE"|"REJECT"|"REQUEST_MORE_INFO", "confidence": "High"|"Medium"|"Low", "level_1_violation": true|false, "reasoning": "3-5 sentences referencing the 4 levels", "next_steps": "specific action for the analyst" }

GUIDELINES:
- level_1_violation must be true if legislative_compliance FAILS or any Human Rights Violation or Contrary to Legislation concern is flagged at High severity.
- A REJECT recommendation with High confidence is appropriate for clear Level 1 violations.
- REQUEST_MORE_INFO is appropriate when actuarial support is claimed but unverified, or language needs clarification.
- Reference specific legislation (Insurance Act, Human Rights Code, Charter) when relevant.

OUTPUT FORMAT: Valid JSON only. No preamble, no markdown code fences, just the JSON object.`;

  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('ANTHROPIC_API_KEY_MISSING');
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      (errorData as { error?: { message?: string } }).error?.message || `API error: ${response.status}`
    );
  }

  const data = await response.json() as { content: Array<{ text: string }> };
  let content = data.content[0].text.trim();
  // Strip markdown code fences if Claude wraps output despite instructions
  if (content.startsWith('```')) {
    content = content.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
  }
  const raw = JSON.parse(content) as Record<string, unknown>;
  return normalizeAnalysisResult(raw);
}
