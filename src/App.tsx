/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ScanResult, UserStats } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Scan from './pages/Scan';
import Results from './pages/Results';
import Dashboard from './pages/Dashboard';

interface HistoryContextType {
  history: ScanResult[];
  addResult: (result: ScanResult) => void;
  deleteResult: (id: string) => void;
  stats: UserStats;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<ScanResult[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('phishshield_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  const addResult = (result: ScanResult) => {
    const newHistory = [result, ...history];
    setHistory(newHistory);
    localStorage.setItem('phishshield_history', JSON.stringify(newHistory));
  };

  const deleteResult = (id: string) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem('phishshield_history', JSON.stringify(newHistory));
  };

  const stats: UserStats = {
    totalScans: history.length,
    threatsDetected: history.filter(h => h.verdict === 'dangerous').length,
    safeItems: history.filter(h => h.verdict === 'safe').length,
    highRiskAlerts: history.filter(h => h.score >= 80).length,
  };

  return (
    <HistoryContext.Provider value={{ history, addResult, deleteResult, stats }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) throw new Error('useHistory must be used within HistoryProvider');
  return context;
}

export default function App() {
  return (
    <HistoryProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/scan" element={<Scan />} />
              <Route path="/results/:id" element={<Results />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HistoryProvider>
  );
}
