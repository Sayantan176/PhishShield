/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, Search, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Scan', path: '/scan', icon: Search },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-lg group-hover:bg-cyber-green transition-colors">
            <Shield size={24} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter uppercase whitespace-nowrap">
            Phish<span className="text-white/40">Shield</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-2 p-1.5 bg-black/60 backdrop-blur-xl border border-white/5 rounded-2xl">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
                  isActive ? 'text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2 italic">
                  <item.icon size={16} />
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
            Core Engine Operational
          </div>
          <Link 
            to="/scan" 
            className="px-6 py-2.5 bg-cyber-green text-black font-bold text-sm rounded-xl hover:bg-white transition-colors shadow-[0_0_20px_-5px_rgba(0,255,102,0.3)] flex items-center gap-2 group"
          >
            <Zap size={16} />
            Scan Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
