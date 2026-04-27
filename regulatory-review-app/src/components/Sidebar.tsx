import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FilePlus, ChevronDown, X, MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Review Queue', path: '/', icon: LayoutDashboard },
  { label: 'File a Rule Proposal', path: '/submit', icon: FilePlus },
  { label: 'Knowledge Assistant', path: '/chatbot', icon: MessageCircle },
];

const REVIEW_LEVELS = [
  {
    num: '1',
    label: 'Basic Compliance',
    desc: 'Human Rights Code · Insurance Act · UDAP',
    dot: 'bg-red-400',
    criteria: [
      'Violates protected grounds (race, age, sex, disability, etc.)?',
      'Constitutes unfair discrimination or uses a proxy characteristic?',
      'Duplicates an existing approved rule (Copycat Rule)?',
    ],
    note: 'Level 1 failure = full-stop rejection.',
  },
  {
    num: '2',
    label: 'Fairness Principles',
    desc: "FSRA's six consumer fairness criteria",
    dot: 'bg-orange-400',
    criteria: [
      'Accurate pricing based on relevant risk factors?',
      'Free from direct or indirect discrimination?',
      'Does not unfairly restrict access to mandatory coverage?',
      'Prevents unnecessary cost pass-through to consumers?',
      'Proportionate and balanced for insurer and consumer?',
      'Language is clear and unambiguous?',
    ],
    note: null,
  },
  {
    num: '3',
    label: 'Actuarial Soundness',
    desc: 'Risk relevance and measurability',
    dot: 'bg-yellow-400',
    criteria: [
      'Direct, demonstrable link to driver behaviour or claims exposure?',
      'Criteria are specific and measurable — not vague or arbitrary?',
      'Could be applied consistently across applicants?',
      'Actuarial or statistical support provided or implied?',
    ],
    note: null,
  },
  {
    num: '4',
    label: 'Public Policy',
    desc: 'Consumer protection and equity',
    dot: 'bg-sky-400',
    criteria: [
      'Appropriate from a consumer protection standpoint?',
      'Could create barriers for newcomers, low-income, or disabled applicants?',
      'Conflicts with broader FSRA consumer protection priorities?',
    ],
    note: null,
  },
];

const REJECTION_GROUNDS = [
  'Not Risk-Relevant',
  'Vague Language',
  'Copycat Rule',
  'Human Rights Violation',
  'Contrary to Legislation',
  'Discriminatory Impact',
];

const LEGISLATION = [
  { label: 'Insurance Act', tag: 'RSO 1990' },
  { label: 'Human Rights Code', tag: 'RSO 1990' },
  { label: 'UDAP', tag: 'Guidelines' },
  { label: 'Take All Comers Rule', tag: 'FSRA' },
];

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedLevel, setExpandedLevel] = useState<string | null>(null);

  return (
    <aside className="w-64 h-screen flex flex-col flex-shrink-0 bg-[#0c2340] text-white overflow-y-auto">
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6l-9-4z" />
            </svg>
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight leading-none">FSRA</div>
            <div className="text-[10px] text-blue-300 leading-tight mt-0.5">
              Financial Services<br />Regulatory Authority
            </div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-white/10 transition-colors shrink-0">
            <X className="w-4 h-4 text-blue-300" />
          </button>
        )}
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 bg-white/8 border border-white/10 rounded-md px-2 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <span className="text-[10px] text-blue-200">Ontario Auto Insurance · 2024</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-4 border-b border-white/10">
        <div className="text-[9px] font-bold uppercase tracking-widest text-blue-400/80 px-2 mb-2">
          Navigation
        </div>
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => { navigate(path); onClose?.(); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm mb-0.5 transition-all ${
                active
                  ? 'bg-white/15 text-white font-semibold shadow-sm'
                  : 'text-blue-200 hover:bg-white/8 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Review Framework */}
      <div className="px-3 py-4 border-b border-white/10">
        <div className="text-[9px] font-bold uppercase tracking-widest text-blue-400/80 px-2 mb-3">
          Review Framework
        </div>
        <div className="space-y-0.5">
          {REVIEW_LEVELS.map(({ num, label, desc, dot, criteria, note }) => {
            const open = expandedLevel === num;
            return (
              <div key={num}>
                <button
                  onClick={() => setExpandedLevel(open ? null : num)}
                  className="w-full flex items-start gap-2.5 px-2 py-1.5 rounded-md hover:bg-white/8 transition-colors text-left"
                >
                  <div className={`w-2 h-2 rounded-full ${dot} shrink-0 mt-1.5`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white leading-tight">
                      L{num} — {label}
                    </div>
                    <div className="text-[10px] text-blue-300/75 leading-snug mt-0.5">{desc}</div>
                  </div>
                  <ChevronDown
                    className={`w-3 h-3 text-blue-400 shrink-0 mt-1 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && (
                  <div className="mx-2 mb-1.5 bg-white/5 border border-white/10 rounded-md px-3 py-2.5">
                    <ul className="space-y-1.5">
                      {criteria.map((c) => (
                        <li key={c} className="flex items-start gap-1.5 text-[10px] text-blue-200 leading-snug">
                          <span className="text-blue-400 shrink-0 mt-0.5">›</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                    {note && (
                      <div className="mt-2 pt-2 border-t border-white/10 text-[9px] text-red-300 font-medium">
                        {note}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Rejection Grounds */}
      <div className="px-3 py-4 border-b border-white/10">
        <div className="text-[9px] font-bold uppercase tracking-widest text-blue-400/80 px-2 mb-3">
          Rejection Grounds
        </div>
        <div className="px-2 space-y-1.5">
          {REJECTION_GROUNDS.map((g) => (
            <div key={g} className="flex items-center gap-2 text-xs text-blue-200">
              <div className="w-1 h-1 rounded-full bg-blue-400 shrink-0" />
              {g}
            </div>
          ))}
        </div>
      </div>

      {/* Key Legislation */}
      <div className="px-3 py-4 flex-1">
        <div className="text-[9px] font-bold uppercase tracking-widest text-blue-400/80 px-2 mb-3">
          Key Legislation
        </div>
        <div className="px-2 space-y-2">
          {LEGISLATION.map(({ label, tag }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs text-blue-200">{label}</span>
              <span className="text-[9px] text-blue-400 bg-white/8 border border-white/10 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/10">
        <div className="text-[9px] text-blue-400/50">© 2024 FSRA · Government of Ontario</div>
      </div>
    </aside>
  );
}
