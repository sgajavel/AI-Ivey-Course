import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import Anthropic from '@anthropic-ai/sdk';
import { buildStaticSystemBlock, buildRetrievedBlock } from './systemPrompt.ts';
import { searchPrecedents } from './precedentSearch.ts';

const PORT = Number(process.env.PORT ?? 3001);
const MODEL = 'claude-sonnet-4-6';
const MAX_TOKENS = 4000;

const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) {
  console.error(
    '[server] ANTHROPIC_API_KEY is not set. Copy .env.example to .env and paste your key.'
  );
  process.exit(1);
}

const client = new Anthropic({ apiKey });
const app = express();
app.use(express.json({ limit: '256kb' }));

const STATIC_SYSTEM_BLOCK = buildStaticSystemBlock();

type ChatRole = 'user' | 'assistant';
interface ChatMessage {
  role: ChatRole;
  content: string;
}
interface ChatRequestBody {
  messages: ChatMessage[];
  userQuery: string;
}

function isChatBody(body: unknown): body is ChatRequestBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;
  if (typeof b.userQuery !== 'string' || !b.userQuery.trim()) return false;
  if (!Array.isArray(b.messages)) return false;
  return b.messages.every(
    (m) =>
      m &&
      typeof m === 'object' &&
      (m.role === 'user' || m.role === 'assistant') &&
      typeof m.content === 'string'
  );
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, model: MODEL });
});

app.post('/api/chat', async (req: Request, res: Response) => {
  if (!isChatBody(req.body)) {
    res.status(400).json({ error: 'Invalid request body.' });
    return;
  }
  const { messages, userQuery } = req.body;

  try {
    const retrieved = searchPrecedents(userQuery, 5);

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: [
        {
          type: 'text',
          text: STATIC_SYSTEM_BLOCK,
          cache_control: { type: 'ephemeral' },
        },
        {
          type: 'text',
          text: buildRetrievedBlock(retrieved),
        },
      ],
      messages,
    });

    const firstText = response.content.find((block) => block.type === 'text');
    if (!firstText || firstText.type !== 'text') {
      res.status(500).json({ error: 'Model returned no text content.' });
      return;
    }

    const usage = response.usage as {
      cache_read_input_tokens?: number;
      cache_creation_input_tokens?: number;
      input_tokens?: number;
      output_tokens?: number;
    };
    console.log(
      `[chat] retrieved=${retrieved.map((r) => r.id).join(',')} | ` +
        `in=${usage.input_tokens ?? '?'} out=${usage.output_tokens ?? '?'} ` +
        `cache_read=${usage.cache_read_input_tokens ?? 0} ` +
        `cache_write=${usage.cache_creation_input_tokens ?? 0}`
    );

    res.json({ content: firstText.text });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[chat] error:', message);
    res.status(500).json({ error: message });
  }
});

interface AnalyzeRuleBody {
  ruleId: string;
  ruleText: string;
  insurerRationale: string;
  category: string;
  insurerName: string;
  dateSubmitted: string;
}

function isAnalyzeBody(body: unknown): body is AnalyzeRuleBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.ruleId === 'string' &&
    typeof b.ruleText === 'string' &&
    typeof b.insurerRationale === 'string' &&
    typeof b.category === 'string' &&
    typeof b.insurerName === 'string' &&
    typeof b.dateSubmitted === 'string'
  );
}

function buildAnalysisPrompt(b: AnalyzeRuleBody): string {
  return `ROLE: You are an expert regulatory analyst at FSRA (Financial Services Regulatory Authority of Ontario) evaluating proposed auto insurance underwriting decline rules. These rules are exceptions to Ontario's Take All Comers Rule, which requires insurers to accept all applicants unless an exception has been approved.

CONTEXT — PROPOSED RULE UNDER REVIEW:
Rule ID: ${b.ruleId}
Insurer: ${b.insurerName}
Date Submitted: ${b.dateSubmitted}
Proposed Rule: ${b.ruleText}
Insurer's Rationale: ${b.insurerRationale}
Category: ${b.category}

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
}

function normalizeAnalysisContent(raw: string): string {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('No JSON object found in model response');
  const parsed = JSON.parse(match[0]) as unknown;
  return JSON.stringify(lowercaseKeys(parsed));
}

function lowercaseKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(lowercaseKeys);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k.toLowerCase()] = lowercaseKeys(v);
    }
    return out;
  }
  return value;
}

app.post('/api/analyze-rule', async (req: Request, res: Response) => {
  if (!isAnalyzeBody(req.body)) {
    res.status(400).json({ error: 'Invalid request body.' });
    return;
  }
  const body = req.body;

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [{ role: 'user', content: buildAnalysisPrompt(body) }],
    });

    const firstText = response.content.find((block) => block.type === 'text');
    if (!firstText || firstText.type !== 'text') {
      res.status(500).json({ error: 'Model returned no text content.' });
      return;
    }

    console.log(`[analyze] ruleId=${body.ruleId} out=${response.usage.output_tokens}`);
    res.json({ content: normalizeAnalysisContent(firstText.text) });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[analyze] error:', message);
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
  console.log(`[server] model: ${MODEL}`);
});
