import { precedentRules, type PrecedentRule } from '../src/data/precedentRules.js';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'and', 'or', 'but', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'by',
  'from', 'as', 'that', 'this', 'these', 'those', 'it', 'its', 'would',
  'could', 'should', 'will', 'can', 'may', 'might', 'do', 'does', 'did',
  'have', 'has', 'had', 'i', 'you', 'he', 'she', 'we', 'they', 'what',
  'why', 'how', 'when', 'where', 'which', 'who', 'me', 'my', 'your',
  'their', 'our', 'rule', 'rules', 'decline', 'insurer', 'applicant',
  'tell', 'show', 'about', 'please', 'thanks',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

function score(rule: PrecedentRule, queryTokens: Set<string>, rawQuery: string): number {
  const lowerQuery = rawQuery.toLowerCase();
  if (lowerQuery.includes(rule.id.toLowerCase())) return 1000;

  const fields: Array<{ text: string; weight: number }> = [
    { text: rule.ruleText, weight: 3 },
    { text: rule.category, weight: 2.5 },
    { text: rule.insurerRationale, weight: 1.5 },
    { text: rule.outcomeReasoning ?? '', weight: 2 },
    { text: rule.insurer, weight: 1 },
  ];

  let s = 0;
  for (const { text, weight } of fields) {
    const tokens = tokenize(text);
    for (const t of tokens) {
      if (queryTokens.has(t)) s += weight;
    }
  }
  return s;
}

export function searchPrecedents(query: string, limit = 5): PrecedentRule[] {
  const tokens = new Set(tokenize(query));

  const idRegex = /\bDR-\d{3}\b/gi;
  const idMatches = new Set((query.match(idRegex) ?? []).map((m) => m.toUpperCase()));
  const forcedHits = precedentRules.filter((r) => idMatches.has(r.id));

  const scored = precedentRules
    .filter((r) => !idMatches.has(r.id))
    .map((r) => ({ rule: r, s: score(r, tokens, query) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, Math.max(0, limit - forcedHits.length))
    .map((x) => x.rule);

  const combined = [...forcedHits, ...scored];

  if (combined.length === 0) {
    return precedentRules.filter((r) => r.likelyOutcome).slice(0, limit);
  }
  return combined;
}
