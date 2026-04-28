/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, AlertTriangle, CheckCircle2, History, Trash2, ArrowUpRight, BarChart3, Fingerprint } from 'lucide-react';
import { useHistory } from '../App';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { history, stats, deleteResult } = useHistory();

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-12"
      >
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-12">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-display font-bold">Threat <span className="italic text-white/40">Registry</span></h1>
            <p className="text-white/60 text-lg">Detailed overview of your scanning activity and detected indicators.</p>
          </div>
          <div className="flex items-center gap-4 text-sm font-mono uppercase tracking-widest text-white/40">
            <Fingerprint size={16} /> User Hash: {crypto.randomUUID().slice(0, 8)}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon={<History size={20} />} label="Total Inspections" value={stats.totalScans} />
          <StatCard icon={<Shield size={20} />} label="Threats Defused" value={stats.threatsDetected} variant="danger" />
          <StatCard icon={<CheckCircle2 size={20} />} label="Safe Documents" value={stats.safeItems} variant="success" />
          <StatCard icon={<BarChart3 size={20} />} label="Risk Alerts" value={stats.highRiskAlerts} variant="warning" />
        </div>

        {/* History List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              Scan Logs <span className="text-sm font-mono font-normal opacity-40">[{history.length}]</span>
            </h2>
          </div>

          <div className="space-y-4">
            {history.length === 0 ? (
              <div className="py-24 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-center">
                <div className="p-4 bg-white/5 rounded-full mb-4 text-white/20">
                  <Shield size={48} />
                </div>
                <h3 className="text-xl font-bold">No Records Found</h3>
                <p className="text-white/40 mt-2">Your threat intelligence registry is empty.</p>
                <Link to="/scan" className="mt-6 px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-cyber-green transition-colors">
                  Start First Scan
                </Link>
              </div>
            ) : (
              history.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-cyber-gray border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className={`p-4 rounded-xl ${
                      item.verdict === 'dangerous' ? 'bg-cyber-red/10 text-cyber-red' :
                      item.verdict === 'suspicious' ? 'bg-cyber-yellow/10 text-cyber-yellow' :
                      'bg-cyber-green/10 text-cyber-green'
                    }`}>
                      {item.verdict === 'dangerous' ? <AlertTriangle size={24} /> : 
                       item.verdict === 'suspicious' ? <AlertTriangle size={24} /> : 
                       <Shield size={24} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className="font-bold text-lg">{item.type.toUpperCase()} Scan</h4>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${
                          item.verdict === 'dangerous' ? 'text-cyber-red border-cyber-red/20' :
                          item.verdict === 'suspicious' ? 'text-cyber-yellow border-cyber-yellow/20' :
                          'text-cyber-green border-cyber-green/20'
                        }`}>
                          {item.verdict}
                        </span>
                      </div>
                      <p className="text-sm text-white/40 mt-1">
                        {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                    <div className="flex flex-col items-end">
                      <div className="text-xs font-mono uppercase tracking-widest text-white/20">Risk Score</div>
                      <div className="text-xl font-display font-bold tabular-nums">%{item.score}</div>
                    </div>
                    <div className="flex items-center gap-2">
                       <Link 
                        to={`/results/${item.id}`}
                        className="p-3 bg-white/5 hover:bg-white text-white hover:text-black transition-all rounded-xl"
                      >
                        <ArrowUpRight size={20} />
                      </Link>
                      <button 
                        onClick={() => deleteResult(item.id)}
                        className="p-3 bg-white/5 hover:bg-cyber-red/20 text-white/40 hover:text-cyber-red transition-all rounded-xl"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ icon, label, value, variant }: { icon: any, label: string, value: number, variant?: 'danger' | 'success' | 'warning' }) {
  const styles = {
    danger: 'text-cyber-red border-cyber-red/20',
    success: 'text-cyber-green border-cyber-green/20',
    warning: 'text-cyber-yellow border-cyber-yellow/20',
    default: 'text-white border-white/5'
  };

  const accentClass = variant ? styles[variant] : styles.default;

  return (
    <div className={`bg-cyber-gray border p-8 rounded-2xl ${accentClass}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="opacity-40">{icon}</div>
        <div className="text-xs font-mono uppercase tracking-widest opacity-40">{label}</div>
      </div>
      <div className="text-4xl font-display font-bold tabular-nums">{value}</div>
    </div>
  );
}
