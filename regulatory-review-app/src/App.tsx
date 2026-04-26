import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { sampleRules } from './data/sampleRules';
import type { Rule } from './data/sampleRules';
import Dashboard from './components/Dashboard';
import ReviewWorkflow from './components/ReviewWorkflow';
import DecisionOutput from './components/DecisionOutput';
import SubmitRule from './components/SubmitRule';

export default function App() {
  const [rules, setRules] = useState<Rule[]>(sampleRules);

  const handleDecisionFinalized = useCallback(
    (ruleId: string, decision: 'approved' | 'rejected' | 'needs_review') => {
      setRules((prev) =>
        prev.map((r) => (r.id === ruleId ? { ...r, status: decision } : r))
      );
    },
    []
  );

  const handleSubmitRule = useCallback(
    (ruleData: Omit<Rule, 'id' | 'status'>): string => {
      const maxNum = rules.reduce((max, r) => {
        const n = parseInt(r.id.replace('DR-', ''), 10);
        return isNaN(n) ? max : Math.max(max, n);
      }, 0);
      const newId = `DR-${String(maxNum + 1).padStart(3, '0')}`;
      setRules((prev) => [...prev, { ...ruleData, id: newId, status: 'pending' }]);
      return newId;
    },
    [rules]
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard rules={rules} />} />
        <Route
          path="/review/:ruleId"
          element={<ReviewWorkflow rules={rules} onDecisionFinalized={handleDecisionFinalized} />}
        />
        <Route path="/decision/:ruleId" element={<DecisionOutput />} />
        <Route path="/submit" element={<SubmitRule onSubmit={handleSubmitRule} />} />
      </Routes>
    </BrowserRouter>
  );
}
