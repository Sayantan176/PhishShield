/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, Search, LayoutDashboard, Zap, Lock, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden border-b border-white/10 editorial-grid">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-green/10 border border-cyber-green/20 text-cyber-green text-xs font-mono uppercase tracking-widest">
              <Zap size={14} />
              AI-Powered Security
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight tracking-tight max-w-4xl">
              Detect <span className="text-white/40 italic">Digital</span> Deception <span className="text-cyber-green">Instantly.</span>
            </h1>
            
            <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
              PhishShield uses advanced large language models to analyze URLs, messages, and screenshots for phishing patterns. Protect yourself from social engineering with millisecond precision.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <Link to="/scan" className="px-8 py-4 bg-white text-black font-display font-bold text-lg hover:bg-cyber-green transition-colors flex items-center gap-2 group">
                Scan Suspicious Content
                <Search size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/scan?demo=true" className="px-8 py-4 border border-white/20 hover:border-white transition-colors font-display font-medium text-lg">
                Try Demo
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Hero Image / Visualization */}
        <div className="absolute top-0 right-0 w-[60%] h-full opacity-60 pointer-events-none hidden md:block">
           <img 
            src="/src/assets/images/phishshield_hero_1777273943985.png" 
            alt="Security Visualization" 
            className="w-full h-full object-cover mix-blend-screen"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-cyber-black" />
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-0 w-1/3 aspect-square bg-cyber-green/5 blur-[120px] rounded-full" />
      </section>

      {/* Trust Indicators */}
      <section className="py-12 border-b border-white/10 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale">
            <div className="text-2xl font-display font-bold">SECURE.IO</div>
            <div className="text-2xl font-display font-bold italic">THREAT_LABS</div>
            <div className="text-2xl font-display font-bold">SENTINEL</div>
            <div className="text-2xl font-display font-bold underline decoration-4 underline-offset-4">VAULT_X</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-cyber-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
            <FeatureCard 
              icon={<Shield className="text-cyber-green" />}
              title="URL Verification"
              description="Deep-verify domains, redirects, and SSL certificates for anomalies."
            />
            <FeatureCard 
              icon={<Search className="text-cyber-green" />}
              title="Message Analysis"
              description="Analyze SMS and WhatsApp text for urgency and manipulation tactics."
            />
            <FeatureCard 
              icon={<Eye className="text-cyber-green" />}
              title="Vision Scanning"
              description="Upload screenshots of emails or apps to detect UI spoofing."
            />
            <FeatureCard 
              icon={<Zap className="text-cyber-green" />}
              title="Instant Verdict"
              description="Get a clear Safe/Suspicious/Dangerous verdict in seconds."
            />
            <FeatureCard 
              icon={<Lock className="text-cyber-green" />}
              title="Privacy First"
              description="Your scanned content is analyzed then discarded. We never store personal data."
            />
            <FeatureCard 
              icon={<LayoutDashboard className="text-cyber-green" />}
              title="Security History"
              description="Keep track of your scans and build a personal database of known threats."
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 bg-cyber-gray overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                How <span className="italic text-white/40">PhishShield</span> Protects You
              </h2>
              <div className="space-y-8">
                <Step num="01" title="Input Data" desc="Paste a URL or upload a screenshot of the suspicious content." />
                <Step num="02" title="AI Analysis" desc="Gemini 3-Flash analyzes the semantics, intent, and technical indicators." />
                <Step num="03" title="Verdict" desc="Receive a detailed risk report with actionable safety steps." />
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square bg-cyber-light border border-white/5 rounded-3xl p-8 flex flex-col justify-center gap-6 relative z-10">
                <div className="space-y-4">
                  <div className="h-4 w-1/3 bg-cyber-green/20 rounded" />
                  <div className="h-4 w-full bg-white/10 rounded" />
                  <div className="h-4 w-full bg-white/10 rounded" />
                  <div className="h-4 w-2/3 bg-white/10 rounded" />
                </div>
                <div className="mt-8 p-4 border border-cyber-red/20 bg-cyber-red/5 rounded-xl">
                  <div className="flex items-center gap-2 text-cyber-red font-mono text-sm uppercase">
                    <Shield size={16} /> Danger Detected
                  </div>
                  <div className="mt-2 text-sm text-white/60">High urgency detected. Likely impersonation attempt.</div>
                </div>
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyber-green/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="bg-cyber-black p-10 flex flex-col gap-4 group hover:bg-cyber-gray transition-colors">
      <div className="p-3 bg-white/5 w-fit rounded-lg group-hover:bg-cyber-green/10 group-hover:text-cyber-green transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-display font-bold">{title}</h3>
      <p className="text-white/50 leading-relaxed">{description}</p>
    </div>
  );
}

function Step({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex gap-6">
      <div className="font-mono text-cyber-green text-lg">{num}</div>
      <div>
        <h4 className="text-lg font-bold mb-1">{title}</h4>
        <p className="text-white/50">{desc}</p>
      </div>
    </div>
  );
}
