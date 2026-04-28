/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Mail, MessageSquare, Image as ImageIcon, Search, AlertCircle, Loader2, Wand2 } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useHistory } from '../App';
import { analyzeContent } from '../services/geminiService';
import { ScanType } from '../types';

export default function Scan() {
  const [activeTab, setActiveTab] = useState<ScanType>('url');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addResult } = useHistory();

  useEffect(() => {
    if (searchParams.get('demo') === 'true') {
      setActiveTab('email');
      setContent("URGENT: Your account access has been restricted. We detected a suspicious login attempt from Moscow, Russia. Please click here to verify your identity and avoid permanent suspension: http://account-security-verification-portal.net/login");
    }
  }, [searchParams]);

  const loadDemo = (type: ScanType) => {
    setActiveTab(type);
    if (type === 'url') setContent('https://paypal-secure-center.com/login?token=8291');
    if (type === 'email') setContent('Subject: Payment Issue\nDear Customer, your recent transaction of $849.99 was flagged. If you did not authorize this, please log in immediately to resolve the dispute.');
    if (type === 'message') setContent('UPS: Your package was diverted due to an incorrect address. Visit https://ups-tracking-delivery.com to update and pay the $1.99 re-delivery fee.');
    if (type === 'screenshot') setError("Demo screenshots are not available, please upload your own or use text/URL.");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size exceeds 5MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startScan = async () => {
    if (!content && !image) {
      setError("Please provide some content to analyze.");
      return;
    }

    setIsScanning(true);
    setError(null);

    try {
      const result = await analyzeContent(activeTab, content, image || undefined);
      addResult(result);
      navigate(`/results/${result.id}`);
    } catch (err: any) {
      setError(err.message || "Something went wrong during the analysis.");
    } finally {
      setIsScanning(false);
    }
  };

  const tabs = [
    { id: 'url', label: 'URL', icon: Globe },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'message', label: 'Message', icon: MessageSquare },
    { id: 'screenshot', label: 'Screenshot', icon: ImageIcon },
  ] as const;

  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-8"
      >
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-display font-bold">Initiate Threat <span className="italic text-white/40">Scan</span></h1>
          <p className="text-white/60">Choose your input type and our AI will build a security profile.</p>
        </div>

        {/* Tab Switching */}
        <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setContent('');
                setImage(null);
                setError(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.id 
                  ? 'bg-white text-black shadow-lg' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon size={18} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="bg-cyber-gray border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'url' ? (
              <motion.div
                key="url"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <label className="block text-sm font-mono text-white/40 uppercase tracking-widest">Target URL</label>
                <input
                  type="text"
                  placeholder="https://suspicious-site.com/login"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-cyber-black border border-white/20 rounded-xl p-4 text-lg focus:border-cyber-green focus:outline-none transition-colors"
                />
              </motion.div>
            ) : activeTab === 'screenshot' ? (
              <motion.div
                key="screenshot"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <label className="block text-sm font-mono text-white/40 uppercase tracking-widest">Image Upload</label>
                <div 
                  className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 transition-colors ${
                    image ? 'border-cyber-green/50 bg-cyber-green/5' : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {image ? (
                    <div className="relative group">
                      <img src={image} alt="Preview" className="max-h-64 rounded-xl shadow-xl border border-white/10" />
                      <button 
                        onClick={() => setImage(null)}
                        className="absolute top-2 right-2 p-2 bg-cyber-red text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <AlertCircle size={16} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 bg-white/5 rounded-full text-white/40">
                        <ImageIcon size={32} />
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-medium">Select a screenshot</p>
                        <p className="text-white/40 text-sm mt-1">PNG, JPG or WebP up to 5MB</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="image-upload"
                      />
                      <label 
                        htmlFor="image-upload"
                        className="px-6 py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg cursor-pointer font-medium"
                      >
                        Browse Files
                      </label>
                    </>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="text"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <label className="block text-sm font-mono text-white/40 uppercase tracking-widest">Content Body</label>
                <textarea
                  rows={8}
                  placeholder={`Paste the ${activeTab} content here for deep inspection...`}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-cyber-black border border-white/20 rounded-xl p-4 text-lg focus:border-cyber-green focus:outline-none transition-colors resize-none"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-cyber-red/10 border border-cyber-red/20 rounded-xl flex items-center gap-3 text-cyber-red"
            >
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}

          <div className="mt-8 flex justify-between items-center">
            <button
              onClick={() => loadDemo(activeTab)}
              className="text-xs font-mono uppercase tracking-[0.2em] text-white/30 hover:text-cyber-green transition-colors flex items-center gap-2"
            >
              <Wand2 size={14} /> Try Demo Payload
            </button>
            <button
              onClick={startScan}
              disabled={isScanning}
              className={`px-10 py-4 bg-white text-black font-display font-bold text-lg rounded-lg flex items-center gap-3 transition-all ${
                isScanning ? 'opacity-70 cursor-not-allowed px-12' : 'hover:bg-cyber-green hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isScanning ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  Analyzing Security...
                </>
              ) : (
                <>
                  Analyze Threat
                  <Search size={22} />
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
