import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { sampleRules } from './data/sampleRules';
import type { Rule } from './data/sampleRules';
import Dashboard from './components/Dashboard';
import ReviewWorkflow from './components/ReviewWorkflow';
import DecisionOutput from './components/DecisionOutput';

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

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard rules={rules} />} />
        <Route
          path="/review/:ruleId"
          element={<ReviewWorkflow onDecisionFinalized={handleDecisionFinalized} />}
        />
        <Route path="/decision/:ruleId" element={<DecisionOutput />} />
      </Routes>
    </BrowserRouter>
  );
}
