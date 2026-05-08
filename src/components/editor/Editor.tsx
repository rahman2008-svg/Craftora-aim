import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { 
  ChevronLeft, 
  Code2, 
  FileCode2, 
  FileJson, 
  Play, 
  Download, 
  Save, 
  Check, 
  RotateCcw,
  Eye,
  Monitor,
  Smartphone,
  Tablet,
  Layout,
  ExternalLink
} from 'lucide-react';
import { projectStorage } from '../../lib/storage';
import { Project } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

type Tab = 'html' | 'css' | 'js';

export function EditorWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('html');
  const [isSaving, setIsSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showPreview, setShowPreview] = useState(true);
  
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (id) {
      const p = projectStorage.getProject(id);
      if (p) setProject(p);
      else {
        toast.error('Project not found');
        navigate('/dashboard');
      }
    }
  }, [id, navigate]);

  useEffect(() => {
    updatePreview();
  }, [project, showPreview]);

  const updatePreview = () => {
    if (!project || !iframeRef.current) return;
    
    const combinedContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <script src="https://cdn.tailwindcss.com"></script>
          <style>${project.css}</style>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
          <script>
            // Ensure tailwind is configured for Inter/Playfair
            tailwind.config = {
              theme: {
                extend: {
                  fontFamily: {
                    sans: ['Inter', 'sans-serif'],
                    serif: ['Playfair Display', 'serif'],
                  }
                }
              }
            }
          </script>
        </head>
        <body class="bg-white">
          ${project.html}
          <script>${project.js}</script>
        </body>
      </html>
    `;
    
    const iframe = iframeRef.current;
    if (iframe.contentWindow) {
      iframe.srcdoc = combinedContent;
    }
  };

  const handleSave = () => {
    if (project) {
      setIsSaving(true);
      projectStorage.saveProject(project);
      setTimeout(() => {
        setIsSaving(false);
        toast.success('Project saved locally');
      }, 500);
    }
  };

  const handleChange = (value: string | undefined) => {
    if (!project) return;
    setProject({
      ...project,
      [activeTab]: value || ''
    });
  };

  const handleExport = () => {
    if (!project) return;
    
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name} | Built with Lumix Web</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>${project.css}</style>
</head>
<body class="bg-white">
    ${project.html}
    <script>${project.js}</script>
</body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Website exported!');
  };

  if (!project) return null;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-brand-bg">
      {/* Editor Header */}
      <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-brand-header">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-1 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-white/20 uppercase tracking-[0.2em]">Projects /</span>
            <span className="text-sm font-black tracking-tight uppercase tracking-widest">{project.name}</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">LIVE</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
           <div className="flex bg-white/[0.03] rounded-xl p-1 border border-white/5 mr-4 shadow-inner">
              <DeviceButton 
                active={previewMode === 'desktop'} 
                onClick={() => setPreviewMode('desktop')} 
                icon={<Monitor size={14} />} 
              />
              <DeviceButton 
                active={previewMode === 'tablet'} 
                onClick={() => setPreviewMode('tablet')} 
                icon={<Tablet size={14} />} 
              />
              <DeviceButton 
                active={previewMode === 'mobile'} 
                onClick={() => setPreviewMode('mobile')} 
                icon={<Smartphone size={14} />} 
              />
           </div>

           <button
            onClick={() => setShowPreview(!showPreview)}
            className={cn(
              "p-2.5 rounded-xl transition-all border border-white/5 shadow-lg",
              showPreview ? "bg-purple-600/20 text-purple-400 border-purple-500/30" : "bg-white/5 text-white/40 hover:text-white"
            )}
           >
             <Eye size={18} />
           </button>

           <div className="h-6 w-px bg-white/10 mx-2" />

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white/60 hover:text-white transition text-[10px] font-black uppercase tracking-[0.2em] disabled:opacity-50"
          >
            {isSaving ? <RotateCcw size={14} className="animate-spin text-purple-400" /> : <Save size={14} />}
            Save
          </button>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:brightness-110 text-white transition text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-purple-500/20 active:scale-95"
          >
            <Download size={14} />
            Publish
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Side */}
        <div className={cn("flex flex-col border-r border-brand-border bg-[#0d0d0d] transition-all duration-700", showPreview ? "w-1/2" : "w-full")}>
           <div className="flex items-center bg-[#050505] h-10 border-b border-brand-border">
              <TabButton 
                active={activeTab === 'html'} 
                onClick={() => setActiveTab('html')} 
                icon={<div className="text-blue-400 font-bold">&#x3C;&#x3E;</div>} 
                label="index.html" 
                accent="blue"
              />
              <TabButton 
                active={activeTab === 'css'} 
                onClick={() => setActiveTab('css')} 
                icon={<div className="text-pink-400 font-bold">#</div>} 
                label="styles.css" 
                accent="pink"
              />
              <TabButton 
                active={activeTab === 'js'} 
                onClick={() => setActiveTab('js')} 
                icon={<div className="text-yellow-400 font-bold">{}</div>} 
                label="main.js" 
                accent="yellow"
              />
           </div>

           <div className="flex-1 overflow-hidden">
              <Editor
                height="100%"
                language={activeTab === 'js' ? 'javascript' : activeTab}
                value={project[activeTab]}
                theme="vs-dark"
                onChange={handleChange}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: 'JetBrains Mono, monospace',
                  padding: { top: 20 },
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  readOnly: false,
                  cursorStyle: 'line',
                  automaticLayout: true,
                }}
              />
           </div>
        </div>

        {/* Preview Side */}
        <AnimatePresence>
          {showPreview && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="flex-1 bg-[#1a1a1a] p-8 flex flex-col relative overflow-hidden"
             >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '16px 16px' }} />

                {/* Device Frame */}
                <div 
                  className={cn(
                    "transition-all duration-700 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.6)] relative overflow-hidden mx-auto flex flex-col border border-white/10",
                    previewMode === 'desktop' ? "w-full h-full rounded-2xl" : 
                    previewMode === 'tablet' ? "w-[768px] h-[95%] rounded-[3rem] border-[12px] border-[#0d0d0d]" :
                    "w-[375px] h-[85%] rounded-[3rem] border-[12px] border-[#0d0d0d]"
                  )}
                >
                  {/* Browser Chrome */}
                  <div className="h-9 bg-[#0d0d0d] border-b border-white/5 flex items-center px-4 space-x-2">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="w-full max-w-sm h-6 bg-white/5 rounded-lg flex items-center px-3 text-[9px] font-black text-white/20 uppercase tracking-widest italic">
                        lumix.io/preview/{project.id}
                      </div>
                    </div>
                  </div>
                  
                  <iframe 
                    ref={iframeRef}
                    className="w-full h-full bg-white"
                    title="Live Preview"
                  />
                </div>

                {/* Status Float */}
                <div className="absolute bottom-12 right-12 flex flex-col items-end gap-3 pointer-events-none">
                  <div className="px-4 py-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] text-white/40 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Synchronized
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    const win = window.open('about:blank', '_blank');
                    if (win) {
                      win.document.write(iframeRef.current?.srcdoc || '');
                      win.document.close();
                    }
                  }}
                  className="absolute bottom-12 left-12 p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all backdrop-blur-xl border border-white/5 shadow-2xl active:scale-95"
                >
                  <ExternalLink size={20} />
                </button>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label, accent }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, accent: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-r border-white/5 h-full relative",
        active ? "bg-[#0d0d0d] text-white" : "text-white/20 hover:bg-white/5 hover:text-white/40"
      )}
    >
      {icon}
      {label}
      {active && (
        <motion.div 
          layoutId="tab-underline" 
          className={cn(
            "absolute bottom-0 left-0 w-full h-0.5",
            accent === 'blue' ? 'bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]' :
            accent === 'pink' ? 'bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.5)]' :
            'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]'
          )} 
        />
      )}
    </button>
  );
}

function DeviceButton({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-2 rounded-lg transition-all",
        active ? "bg-white/10 text-white" : "text-white/20 hover:text-white/40"
      )}
    >
      {icon}
    </button>
  );
}
