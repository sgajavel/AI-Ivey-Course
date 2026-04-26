import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import type { Rule } from '../data/sampleRules';
import StatusBadge from './StatusBadge';

interface DashboardProps {
  rules: Rule[];
}

const STATUS_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'needs_review', label: 'Referred' }
];

export default function Dashboard({ rules }: DashboardProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  const filtered = rules.filter((rule) => {
    const matchesSearch =
      rule.id.toLowerCase().includes(search.toLowerCase()) ||
      rule.insurer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || rule.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const counts = {
    total: rules.length,
    pending: rules.filter((r) => r.status === 'pending').length,
    approved: rules.filter((r) => r.status === 'approved').length,
    rejected: rules.filter((r) => r.status === 'rejected').length,
    needs_review: rules.filter((r) => r.status === 'needs_review').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-base font-semibold text-gray-800">Review Queue</h1>
        <p className="text-xs text-gray-400 mt-0.5">Auto insurance underwriting decline rules pending regulatory review</p>
      </header>

      <main className="px-6 py-6 max-w-6xl">
        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Rules', value: counts.total, color: 'text-gray-800', filter: 'all' },
            { label: 'Pending', value: counts.pending, color: 'text-yellow-700', filter: 'pending' },
            { label: 'Approved', value: counts.approved, color: 'text-green-700', filter: 'approved' },
            { label: 'Rejected', value: counts.rejected, color: 'text-red-700', filter: 'rejected' },
            { label: 'Referred', value: counts.needs_review, color: 'text-purple-700', filter: 'needs_review' }
          ].map(({ label, value, color, filter }) => {
            const active = statusFilter === filter;
            return (
              <button
                key={label}
                onClick={() => setStatusFilter(filter)}
                className={`rounded-lg border p-4 text-center shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                  active
                    ? 'bg-blue-50 border-blue-400 ring-1 ring-blue-400'
                    : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className={`text-2xl font-bold ${color}`}>{value}</div>
                <div className="text-sm text-gray-500 mt-1">{label}</div>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6 p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Rule ID or Insurer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-3 pr-9 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Mobile cards */}
        <div className="sm:hidden space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-400 text-sm">
              No rules match your search.
            </div>
          ) : (
            filtered.map((rule) => (
              <div key={rule.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono font-semibold text-blue-700 text-sm">{rule.id}</div>
                    <div className="text-sm text-gray-800 mt-0.5">{rule.insurer}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{rule.category}</div>
                  </div>
                  <StatusBadge status={rule.status} />
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-400">{rule.dateSubmitted}</div>
                  {rule.status === 'pending' ? (
                    <button
                      onClick={() => navigate(`/review/${rule.id}`)}
                      className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Review
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate(`/decision/${rule.id}`)}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-md hover:bg-gray-200 transition-colors border border-gray-300"
                    >
                      View Decision
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
          <div className="text-xs text-gray-400 text-center py-1">
            Showing {filtered.length} of {rules.length} rules
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden sm:block bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {['Rule ID', 'Insurer', 'Category', 'Date Submitted', 'Status', 'Action'].map((col) => (
                    <th
                      key={col}
                      className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-gray-400 text-sm">
                      No rules match your search.
                    </td>
                  </tr>
                ) : (
                  filtered.map((rule) => (
                    <tr key={rule.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 text-sm font-mono font-medium text-blue-700">{rule.id}</td>
                      <td className="px-5 py-4 text-sm text-gray-800">{rule.insurer}</td>
                      <td className="px-5 py-4 text-sm text-gray-600">{rule.category}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{rule.dateSubmitted}</td>
                      <td className="px-5 py-4">
                        <StatusBadge status={rule.status} />
                      </td>
                      <td className="px-5 py-4">
                        {rule.status === 'pending' ? (
                          <button
                            onClick={() => navigate(`/review/${rule.id}`)}
                            className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                          >
                            Review
                          </button>
                        ) : (
                          <button
                            onClick={() => navigate(`/decision/${rule.id}`)}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-md hover:bg-gray-200 transition-colors border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1"
                          >
                            View Decision
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
            Showing {filtered.length} of {rules.length} rules
          </div>
        </div>
      </main>
    </div>
  );
}
