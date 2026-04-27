import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { sampleRules } from './data/sampleRules';
import type { Rule } from './data/sampleRules';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ReviewWorkflow from './components/ReviewWorkflow';
import DecisionOutput from './components/DecisionOutput';
import SubmitRule from './components/SubmitRule';
import ChatbotPage from './pages/ChatbotPage';

function AppLayout({ rules, setRules }: { rules: Rule[]; setRules: React.Dispatch<React.SetStateAction<Rule[]>> }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isChatbot = location.pathname === '/chatbot';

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
      <div className="flex h-screen overflow-hidden">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`fixed lg:relative inset-y-0 left-0 z-30 transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        <div className="flex-1 overflow-auto flex flex-col min-w-0">
          {/* Mobile top bar — hidden on chatbot which has its own header */}
          <div className={`${isChatbot ? 'hidden' : ''} lg:hidden bg-[#0c2340] text-white px-4 py-3 flex items-center gap-3 shrink-0`}>
            <button onClick={() => setSidebarOpen(true)} className="p-1 rounded hover:bg-white/10 transition-colors">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
                <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6l-9-4z" />
              </svg>
              <span className="font-bold text-sm">FSRA</span>
              <span className="text-[11px] text-blue-300">Regulatory Review</span>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard rules={rules} />} />
              <Route
                path="/review/:ruleId"
                element={<ReviewWorkflow rules={rules} onDecisionFinalized={handleDecisionFinalized} />}
              />
              <Route path="/decision/:ruleId" element={<DecisionOutput />} />
              <Route path="/submit" element={<SubmitRule onSubmit={handleSubmitRule} />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
            </Routes>
          </div>
        </div>
      </div>
  );
}

export default function App() {
  const [rules, setRules] = useState<Rule[]>(sampleRules);
  return (
    <BrowserRouter>
      <AppLayout rules={rules} setRules={setRules} />
    </BrowserRouter>
  );
}
