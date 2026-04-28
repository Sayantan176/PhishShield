/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Github, Twitter, Linkedin, Server } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-cyber-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <Shield className="text-cyber-green" size={32} />
              <span className="text-2xl font-display font-bold tracking-tighter uppercase font-mono">
                Phish<span className="text-white/40">Shield</span>
              </span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Premium cybersecurity intelligence tool for detecting phishing and social engineering threats. Empowering users with AI-driven threat assessment.
            </p>
            <div className="flex items-center gap-4 text-white/40">
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/20 mb-6 underline underline-offset-8 decoration-cyber-green/30">Intelligence</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link to="/scan" className="hover:text-cyber-green transition-colors">Thread Analysis</Link></li>
              <li><Link to="/scan" className="hover:text-cyber-green transition-colors">URL Verification</Link></li>
              <li><Link to="/scan" className="hover:text-cyber-green transition-colors">Message Inspector</Link></li>
              <li><Link to="/scan" className="hover:text-cyber-green transition-colors">Image Forensic</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/20 mb-6 underline underline-offset-8 decoration-cyber-green/30">Platform</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link to="/dashboard" className="hover:text-cyber-green transition-colors">User Registry</Link></li>
              <li><a href="#" className="hover:text-cyber-green transition-colors">Log Explorer</a></li>
              <li><a href="#" className="hover:text-cyber-green transition-colors">Security Docs</a></li>
              <li><a href="#" className="hover:text-cyber-green transition-colors">API Keys</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest flex items-center gap-2">
             <Server size={12} /> Systems are running optimally in Region: US-EAST-1
          </div>
          <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
            © 2026 PHISHSHIELD_SECURITY_SYSTEMS. ALL RIGHTS_RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
