import { jsPDF } from 'jspdf';
import type { AIAnalysisResult } from './aiAnalysis';
import type { Rule } from '../data/sampleRules';

const BLUE: [number, number, number] = [30, 64, 175];
const DARK: [number, number, number] = [17, 24, 39];
const GRAY: [number, number, number] = [107, 114, 128];
const GREEN: [number, number, number] = [22, 101, 52];
const RED: [number, number, number] = [153, 27, 27];
const YELLOW: [number, number, number] = [133, 77, 14];
const PAGE_W = 210;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2;

function statusColor(status: string): [number, number, number] {
  if (status === 'MEETS') return GREEN;
  if (status === 'FAILS') return RED;
  return YELLOW;
}

function statusLabel(status: string) {
  if (status === 'MEETS') return '✓ Meets';
  if (status === 'FAILS') return '✗ Fails';
  return '⚠ Needs Clarification';
}

function severityColor(s: string): [number, number, number] {
  if (s === 'High') return RED;
  if (s === 'Medium') return YELLOW;
  return BLUE;
}

function addWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function checkPageBreak(doc: jsPDF, y: number, needed = 20): number {
  if (y + needed > 280) {
    doc.addPage();
    return 20;
  }
  return y;
}

export function generateAnalysisPdf(rule: Rule, analysis: AIAnalysisResult) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  // ── Header bar ──────────────────────────────────────────────
  doc.setFillColor(...BLUE);
  doc.rect(0, 0, PAGE_W, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Regulatory Review — AI Analysis Report', MARGIN, 11);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}`, MARGIN, 19);
  doc.text(`Rule ID: ${rule.id}  ·  ${rule.insurer}  ·  ${rule.category}`, MARGIN, 24);

  let y = 36;
  doc.setTextColor(...DARK);

  // ── Rule Details ────────────────────────────────────────────
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BLUE);
  doc.text('Rule Details', MARGIN, y);
  y += 5;
  doc.setDrawColor(...BLUE);
  doc.line(MARGIN, y, MARGIN + CONTENT_W, y);
  y += 5;

  doc.setTextColor(...DARK);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Proposed Rule:', MARGIN, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFillColor(239, 246, 255);
  const ruleLines = doc.splitTextToSize(rule.ruleText, CONTENT_W - 6);
  doc.rect(MARGIN, y - 3, CONTENT_W, ruleLines.length * 5 + 4, 'F');
  y = addWrappedText(doc, rule.ruleText, MARGIN + 3, y + 1, CONTENT_W - 6, 5);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.text("Insurer's Rationale:", MARGIN, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  y = addWrappedText(doc, rule.insurerRationale, MARGIN, y, CONTENT_W, 5);
  y += 8;

  // ── Criteria Assessment ──────────────────────────────────────
  y = checkPageBreak(doc, y, 30);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BLUE);
  doc.text('Criteria Assessment', MARGIN, y);
  y += 5;
  doc.setDrawColor(...BLUE);
  doc.line(MARGIN, y, MARGIN + CONTENT_W, y);
  y += 5;

  const criteria: Array<{ label: string; key: keyof typeof analysis.criterion_assessment }> = [
    { label: 'Legislative Compliance', key: 'legislative_compliance' },
    { label: 'Fair Consumer Outcomes', key: 'fair_consumer_outcomes' },
    { label: 'Actuarial Soundness', key: 'actuarial_soundness' },
    { label: 'Clarity & Specificity', key: 'clarity_specificity' },
    { label: 'Public Policy Alignment', key: 'public_policy' },
  ];

  for (const { label, key } of criteria) {
    const a = analysis.criterion_assessment[key];
    y = checkPageBreak(doc, y, 25);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...DARK);
    doc.text(label, MARGIN, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...statusColor(a.status));
    doc.text(statusLabel(a.status), MARGIN + CONTENT_W - doc.getTextWidth(statusLabel(a.status)), y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...DARK);
    y = addWrappedText(doc, a.reasoning, MARGIN + 3, y, CONTENT_W - 3, 4.5);
    if (a.supporting_evidence) {
      doc.setTextColor(...GRAY);
      doc.setFontSize(8);
      y = addWrappedText(doc, `Evidence: ${a.supporting_evidence}`, MARGIN + 3, y, CONTENT_W - 3, 4.5);
      doc.setFontSize(9);
    }
    y += 4;
  }

  // ── Flagged Concerns ─────────────────────────────────────────
  if (analysis.flagged_concerns.length > 0) {
    y = checkPageBreak(doc, y, 20);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...BLUE);
    doc.text('Flagged Concerns', MARGIN, y);
    y += 5;
    doc.setDrawColor(...BLUE);
    doc.line(MARGIN, y, MARGIN + CONTENT_W, y);
    y += 5;

    for (const c of analysis.flagged_concerns) {
      y = checkPageBreak(doc, y, 15);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...severityColor(c.severity));
      doc.text(`[${c.severity}] ${c.concern_type}`, MARGIN, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...DARK);
      y = addWrappedText(doc, c.description, MARGIN + 3, y, CONTENT_W - 3, 4.5);
      y += 3;
    }
  }

  // ── Similar Rules ─────────────────────────────────────────────
  if (analysis.similar_rules.length > 0) {
    y = checkPageBreak(doc, y, 20);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...BLUE);
    doc.text('Similar Rules (Precedent)', MARGIN, y);
    y += 5;
    doc.setDrawColor(...BLUE);
    doc.line(MARGIN, y, MARGIN + CONTENT_W, y);
    y += 5;

    for (const r of analysis.similar_rules) {
      y = checkPageBreak(doc, y, 15);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...DARK);
      doc.text(`${r.rule_id}  —  Similarity: ${Math.round(r.similarity_score * 100)}%  —  Precedent: ${r.precedent_outcome}`, MARGIN, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      y = addWrappedText(doc, r.why_similar, MARGIN + 3, y, CONTENT_W - 3, 4.5);
      y += 3;
    }
  }

  // ── AI Recommendation ────────────────────────────────────────
  y = checkPageBreak(doc, y, 35);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BLUE);
  doc.text('AI Recommendation', MARGIN, y);
  y += 5;
  doc.setDrawColor(...BLUE);
  doc.line(MARGIN, y, MARGIN + CONTENT_W, y);
  y += 5;

  const rec = analysis.recommendation;
  const decColor = rec.decision === 'APPROVE' ? GREEN : rec.decision === 'REJECT' ? RED : YELLOW;
  doc.setFillColor(decColor[0], decColor[1], decColor[2]);
  doc.rect(MARGIN, y - 3, CONTENT_W, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(`${rec.decision.replace(/_/g, ' ')}  —  Confidence: ${rec.confidence}`, MARGIN + 3, y + 3);
  y += 13;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...DARK);
  doc.text('Reasoning:', MARGIN, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  y = addWrappedText(doc, rec.reasoning, MARGIN, y, CONTENT_W, 4.5);
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.text('Recommended Next Steps:', MARGIN, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  y = addWrappedText(doc, rec.next_steps, MARGIN, y, CONTENT_W, 4.5);

  // ── Footer on all pages ───────────────────────────────────────
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(200, 200, 200);
    doc.line(MARGIN, 287, PAGE_W - MARGIN, 287);
    doc.setFontSize(7);
    doc.setTextColor(...GRAY);
    doc.text(`Ontario Regulatory Review System  ·  ${rule.id}  ·  Page ${i} of ${totalPages}`, MARGIN, 292);
  }

  doc.save(`${rule.id}_AI_Analysis_Report.pdf`);
}
