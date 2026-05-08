import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Zap, Loader2, Bot, Cpu, Globe, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateWebsiteFromPrompt } from '../../lib/template-engine';
import { projectStorage } from '../../lib/storage';
import { cn } from '../../lib/utils';
import toast from 'react-hot-toast';

const LOADING_STEPS = [
  { icon: <Bot size={18} />, text: 'Analyzing requirements...' },
  { icon: <Cpu size={18} />, text: 'Matching template patterns...' },
  { icon: <Sparkles size={18} />, text: 'Synthesizing neural assets...' },
  { icon: <Globe size={18} />, text: 'Generating semantic structure...' },
  { icon: <Zap size={18} />, text: 'Optimizing responsive layers...' },
  { icon: <Rocket size={18} />, text: 'Finalizing deployment packet...' },
];

export function Generator() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description');
      return;
    }

    setIsGenerating(true);
    setCurrentStep(0);

    // Simulate AI steps
    for (let i = 0; i < LOADING_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    }

    try {
      const project = generateWebsiteFromPrompt(prompt);
      projectStorage.saveProject(project);
      toast.success('Website Generated Successfully!');
      navigate(`/editor/${project.id}`);
    } catch (err) {
      toast.error('Generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-brand-bg relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl z-10 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/10 border border-purple-500/20 text-[10px] font-black text-purple-400 uppercase tracking-[0.3em] mb-8">
           <Zap size={10} className="fill-purple-400" />
           Neural Engine v4.2 Active
        </div>
        
        <h1 className="text-7xl font-black tracking-tighter leading-none mb-6">
          Dream up <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">the future.</span>
        </h1>
        <p className="text-white/30 text-lg max-w-xl mx-auto mb-16 font-medium leading-relaxed">
          Describe your vision, and our neural networks will construct a complete digital architecture in seconds.
        </p>

        {/* Floating Command Bar inspired input */}
        <div className="relative max-w-2xl mx-auto">
          <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/5 group focus-within:ring-purple-500/30 transition-all duration-500">
            <div className="flex items-center gap-4">
              <div className="pl-4 text-purple-500 opacity-50 group-focus-within:opacity-100 transition-opacity">
                <Sparkles size={24} />
              </div>
              <textarea
                ref={inputRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe the website you want to generate..."
                className="flex-1 bg-transparent py-4 text-lg text-white placeholder-white/20 focus:outline-none resize-none min-h-[60px] h-[60px] font-medium leading-relaxed"
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-black uppercase tracking-widest flex items-center gap-3 hover:brightness-110 active:scale-95 transition-all disabled:opacity-30 disabled:grayscale"
              >
                <span>Generate</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          {['startup', 'minimal portfolio', 'modern shop'].map((tag) => (
            <button 
              key={tag}
              onClick={() => setPrompt(`Generate a ${tag} for a spatial computing company...`)}
              className="px-6 py-2 rounded-full border border-white/5 bg-white/[0.02] text-[10px] font-black text-white/30 uppercase tracking-widest hover:text-white hover:border-white/10 hover:bg-white/5 transition-all"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Processing Status Toast (only during gen) */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-8 right-8 z-[110]"
          >
            <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl py-4 px-6 flex items-center gap-4 shadow-2xl backdrop-blur-xl">
              <div className="relative">
                <div className="w-6 h-6 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 bg-purple-500/20 blur-lg rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-white uppercase tracking-widest">AI Engine Active</span>
                <span className="text-[10px] text-white/40 italic font-medium">{LOADING_STEPS[currentStep].text}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Loading Overlay for the final transition */}
      <AnimatePresence>
        {isGenerating && currentStep >= LOADING_STEPS.length - 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center"
          >
             <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
             >
                <div className="w-1 h-24 bg-gradient-to-b from-transparent via-purple-600 to-transparent mx-auto mb-8 animate-pulse" />
                <h2 className="text-4xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/20">Finalizing Digital Packet</h2>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
