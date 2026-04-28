/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, AlertTriangle, CheckCircle2, ArrowLeft, RefreshCcw, Info, Server } from 'lucide-react';
import { useHistory } from '../App';
import { Verdict } from '../types';

export default function Results() {
  const { id } = useParams();
  const { history } = useHistory();
  
  const result = history.find(h => h.id === id);

  if (!result) {
    return (
      <div className="pt-32 pb-24 px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Scan Report Not Found</h1>
        <Link to="/scan" className="text-cyber-green hover:underline">Return to scanner</Link>
      </div>
    );
  }

  const getVerdictStyles = (verdict: Verdict) => {
    switch (verdict) {
      case 'dangerous': return { color: 'text-cyber-red', bg: 'bg-cyber-red/10', border: 'border-cyber-red/20', icon: AlertTriangle, label: 'Danger Detected' };
      case 'suspicious': return { color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/10', border: 'border-cyber-yellow/20', icon: AlertTriangle, label: 'Suspicious Content' };
      case 'safe': return { color: 'text-cyber-green', bg: 'bg-cyber-green/10', border: 'border-cyber-green/20', icon: CheckCircle2, label: 'Safe Content' };
    }
  };

  const styles = getVerdictStyles(result.verdict);
  const Icon = styles.icon;

  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col gap-10"
      >
        {/* Header / Verdict Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <Link to="/scan" className="text-white/40 hover:text-white flex items-center gap-2 mb-4 text-sm font-mono uppercase tracking-widest transition-colors">
              <ArrowLeft size={14} /> Back to Scan
            </Link>
            <h1 className="text-4xl font-display font-bold">Analysis Report</h1>
            <p className="text-white/40 font-mono text-sm">ID: {result.id} • {new Date(result.timestamp).toLocaleString()}</p>
          </div>
          
          <div className={`p-6 rounded-2xl border ${styles.border} ${styles.bg} flex items-center gap-6 md:w-80`}>
            <div className={`p-4 rounded-xl ${styles.bg} ${styles.color}`}>
              <Icon size={40} />
            </div>
            <div>
              <div className={`text-xs font-mono uppercase tracking-widest ${styles.color}`}>{styles.label}</div>
              <div className="text-2xl font-display font-bold">Score: {result.score}/100</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Analysis Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Executive Summary */}
            <div className="bg-cyber-gray border border-white/10 rounded-2xl p-8">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Info size={20} className="text-white/40" /> Executive Summary
              </h2>
              <p className="text-lg text-white/80 leading-relaxed italic border-l-2 border-cyber-green pl-6 py-1">
                "{result.summary}"
              </p>
              
              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-mono uppercase tracking-widest text-white/40">Key Findings</h3>
                <ul className="space-y-3">
                  {result.detailedReasons.map((reason, i) => (
                    <li key={i} className="flex gap-3 text-white/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2 shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Phishing Indicators */}
            <div className="bg-cyber-gray border border-white/10 rounded-2xl p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Shield size={20} className="text-white/40" /> Technical Indicators
              </h2>
              <div className="space-y-4">
                {result.indicators.map((indicator, i) => (
                  <div key={i} className="flex items-start justify-between p-4 bg-cyber-black border border-white/5 rounded-xl">
                    <div>
                      <div className="font-bold text-white/90">{indicator.type}</div>
                      <div className="text-sm text-white/50 mt-1">{indicator.description}</div>
                    </div>
                    <div className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${
                      indicator.severity === 'high' ? 'text-cyber-red border-cyber-red/20 bg-cyber-red/5' :
                      indicator.severity === 'medium' ? 'text-cyber-yellow border-cyber-yellow/20 bg-cyber-yellow/5' :
                      'text-cyber-green border-cyber-green/20 bg-cyber-green/5'
                    }`}>
                      {indicator.severity}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Advice Column */}
          <div className="space-y-8">
            {/* Safety Protocol */}
            <div className="bg-cyber-gray border border-white/10 rounded-2xl p-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12">
                <Server size={80} />
              </div>
              <h2 className="text-xl font-bold mb-6">Safety Protocol</h2>
              <ul className="space-y-6 relative z-10">
                {result.safetyAdvice.map((advice, i) => (
                  <li key={i} className="flex gap-4 group">
                    <div className="font-mono text-cyber-green opacity-40 group-hover:opacity-100 transition-opacity">0{i+1}.</div>
                    <div className="text-sm text-white/70 leading-relaxed font-medium">
                      {advice}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Confidence Meter */}
            <div className="bg-cyber-gray border border-white/10 rounded-2xl p-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-white/40">AI Confidence</h3>
                <span className="text-sm font-bold">{(result.confidence * 100).toFixed(0)}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${result.confidence * 100}%` }}
                  className="h-full bg-cyber-green"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 gap-4">
              <Link to="/scan" className="w-full py-4 bg-white text-black font-display font-bold text-center rounded-xl hover:bg-cyber-green transition-colors flex items-center justify-center gap-2">
                <RefreshCcw size={18} /> New Scan
              </Link>
              <button className="w-full py-4 border border-white/10 text-white font-display font-bold text-center rounded-xl hover:bg-white/5 transition-colors uppercase tracking-widest text-xs">
                Export Detailed Logs
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
