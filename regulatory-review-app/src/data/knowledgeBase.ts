// Regulatory knowledge base for the chatbot.
// Academic prototype — content is illustrative, not representative of actual FSRA positions.

export interface EvaluationLevel {
  level: 1 | 2 | 3 | 4;
  name: string;
  type: 'required' | 'stretch';
  description: string;
}

export interface FairConsumerOutcome {
  id: number;
  name: string;
  description: string;
}

export interface RejectionReason {
  id: number;
  name: string;
  description: string;
}

export interface LegislationLink {
  title: string;
  note?: string;
}

export const evaluationFramework: EvaluationLevel[] = [
  {
    level: 1,
    name: 'Basic Compliance',
    type: 'required',
    description:
      'Is the rule compliant with all existing regulatory legislation and regulations? Check against the Insurance Act, UDAP, published FSRA guidance, the Human Rights Code, and the Canadian Charter of Rights and Freedoms. Check whether the same or substantially similar rule already exists with another insurer. Non-compliance at Level 1 is typically a full-stop refusal.',
  },
  {
    level: 2,
    name: 'Principles and Fair Consumer Outcomes',
    type: 'stretch',
    description:
      "Is the rule aligned with FSRA's 6 Fair Consumer Outcomes principles? Identify any problematic aspects.",
  },
  {
    level: 3,
    name: 'Risk Relevance',
    type: 'stretch',
    description:
      'Is the rule subjective or arbitrary, or does it have a direct relationship with insurance risk? Does the insurer have actuarial data or analysis to support the proposal? Can they demonstrate a clear link to driver behaviour or claims exposure?',
  },
  {
    level: 4,
    name: 'Public Policy Filter',
    type: 'stretch',
    description:
      'As a regulator tasked with protecting consumers and ensuring fair treatment, is there anything about this proposal that does not seem appropriate? Explain and analyze.',
  },
];

export const fairConsumerOutcomes: FairConsumerOutcome[] = [
  {
    id: 1,
    name: 'Accurate Pricing and Underwriting',
    description:
      "Premiums and coverages closely reflect consumers' individual risk profile. Risk profiles are determined by driving behavior, experience, driving distance, location, vehicle, and other relevant risk factors.",
  },
  {
    id: 2,
    name: 'Absence of Unfair Discrimination, Bias, or Proxies',
    description:
      'Rating and underwriting practices are free from unfair discrimination and bias. Decisions are not directly or indirectly influenced by protected grounds under the Ontario Human Rights Code. Criteria are not used that are direct or indirect proxies for protected or prohibited variables.',
  },
  {
    id: 3,
    name: 'Accessible Products and Coverages',
    description:
      'Rating and underwriting practices balance pricing accuracy with accessibility and suitability. Decisions would not unfairly impact the ability of consumers to access critical auto insurance coverages.',
  },
  {
    id: 4,
    name: 'Cost Mitigation',
    description:
      'Insurers prevent unnecessary and excessive costs from being passed onto consumers.',
  },
  {
    id: 5,
    name: 'Balanced Profitability and Consumer Interests',
    description:
      'Insurers balance their needs for sustainable growth and profitability with fair treatment of consumers. Premiums are based on reasonable profit assumptions.',
  },
  {
    id: 6,
    name: 'Clear Consumer Communications',
    description:
      'Communications impacting policyholder rights are clear and timely. Consumers can access information to understand factors influencing pricing, underwriting and implications for future claims. Communications are delivered through convenient mediums utilizing current technology.',
  },
];

export const commonRejectionReasons: RejectionReason[] = [
  {
    id: 1,
    name: 'Not Risk-Relevant',
    description:
      'The proposed rule is not based on any characteristic of the insured that is relevant to the risk.',
  },
  {
    id: 2,
    name: 'Vague Language',
    description:
      'The vagueness and ambiguity of the language used in the rule might invite a multiplicity of interpretations.',
  },
  {
    id: 3,
    name: 'Copycat Rule',
    description:
      'The rule inappropriately refers to the actions of another insurer rather than presenting its own rationale.',
  },
  {
    id: 4,
    name: 'Human Rights Violation',
    description:
      'The rule transgresses the Human Rights Code and/or the Canadian Charter of Rights and Freedoms.',
  },
  {
    id: 5,
    name: 'Contrary to Legislation',
    description:
      'The rule is contrary to current legislation such as the Insurance Act, UDAP, or published FSRA guidance.',
  },
  {
    id: 6,
    name: 'Discriminatory Impact',
    description:
      'The rule may decline newly licensed drivers or drivers "new" to Canada in ways that create unfair barriers.',
  },
];

export const legislationLinks: LegislationLink[] = [
  { title: 'Insurance Act, R.S.O. 1990, c. I.8' },
  { title: 'Motor Vehicle Accident Claims Act, R.S.O. 1990, c. M.41' },
  { title: 'Financial Services Regulatory Authority of Ontario Act, 2016, S.O. 2016, c. 37, Sched. 8' },
  { title: 'Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9' },
  { title: 'R.R.O. 1990, Reg. 664: Automobile Insurance' },
  { title: 'Compulsory Automobile Insurance Act, R.S.O. 1990, c. C.25' },
  { title: 'Certificate of Automobile Insurance (Ontario)' },
  { title: 'O. Reg. 383/24: Statutory Accident Benefits Schedule' },
  { title: 'Filing Guidelines for Underwriting Rules' },
  { title: 'O. Reg. 777/93: Statutory Conditions — Automobile Insurance' },
  { title: "OAP 1: Ontario Automobile Policy Owner's Policy" },
  { title: 'Unfair or Deceptive Acts or Practices Rule (UDAP)' },
  { title: 'Take-All-Comers Thematic Review Report' },
  { title: 'Fair Treatment of Consumers in Insurance (FSRA guidance)' },
  { title: 'Proposed Guidance: Automobile Insurance Rating and Underwriting Supervision Guidance' },
  { title: 'Highway Traffic Act, R.S.O. 1990' },
];

export const historicallyApprovedBenchmarks: string[] = [
  '1 or more Criminal Code convictions in the preceding 3 years',
  '2 or more at-fault accidents in the preceding 3 years',
  '2 minor convictions + 2 non-payment cancellations within 3 years',
  '1 at-fault accident + 1 minor conviction + 2 non-payment cancellations',
  '1 or more auto insurance fraud convictions in the preceding 10 years',
  'Vehicle used for commercial purposes',
  'Vehicle used in racing/speed tests/competitions',
  "Vehicle used for purposes it wasn't designed for",
  'No driver holds a valid Canadian licence',
  'Vehicles used for police work',
  'Failure to pay outstanding premiums',
  'Improper class of licence or invalid licence',
  'Vehicles modified for speed or racing',
  'Vehicles with unacceptable customizations',
];

export const outOfScopeNote =
  'This tool focuses on underwriting decline rules (the right to decline to offer an auto insurance policy). It is not about underwriting eligibility rules (criteria for optional coverages). If a question is about optional coverage eligibility, politely note that it is out of scope for this tool.';
