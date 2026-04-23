import type { Rule } from '../data/sampleRules';

interface StatusBadgeProps {
  status: Rule['status'];
}

const config: Record<Rule['status'], { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-yellow-100 text-yellow-800 border border-yellow-300'
  },
  approved: {
    label: 'Approved',
    className: 'bg-green-100 text-green-800 border border-green-300'
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-red-100 text-red-800 border border-red-300'
  },
  needs_review: {
    label: 'Needs Review',
    className: 'bg-orange-100 text-orange-800 border border-orange-300'
  }
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
