import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Plus, Code2, Trash2, ExternalLink, Clock } from 'lucide-react';
import { projectStorage } from '../../lib/storage';
import { Project } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setProjects(projectStorage.getProjects().sort((a, b) => b.updatedAt - a.updatedAt));
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this project?')) {
      projectStorage.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      toast.success('Project deleted');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-brand-bg p-8 md:p-12">
      <header className="mb-14 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <div className="w-4 h-[1px] bg-white/20" />
            Workspace
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-2 italic">Creator Hub</h1>
          <p className="text-white/30 text-sm font-medium">Design, code, and deploy with infinite intelligence.</p>
        </div>
        <div className="flex gap-4">
           <Link 
            to="/generator"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 hover:brightness-110 font-black transition-all shadow-[0_10px_30px_rgba(147,51,234,0.2)] text-sm uppercase tracking-widest"
          >
            <Sparkles size={18} />
            Quick Start
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {/* Create New Card */}
        <Link 
          to="/generator"
          className="group relative h-72 border border-white/5 bg-white/[0.02] rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-700 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:border-purple-500/30 transition-all duration-500 relative z-10">
            <Plus size={28} className="text-white/20 group-hover:text-purple-400" />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-white/30 group-hover:text-white relative z-10">New Project</span>
        </Link>

        <AnimatePresence>
          {projects.map((project, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={project.id}
            >
              <Link 
                to={`/editor/${project.id}`}
                className="group relative h-72 border border-brand-border bg-[#0a0a0b] rounded-[2rem] overflow-hidden flex flex-col hover:border-white/20 transition-all duration-500 shadow-2xl hover:-translate-y-2"
              >
                {/* Preview Area */}
                <div className="flex-1 bg-[#050505] overflow-hidden relative border-b border-brand-border">
                   <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-50" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-all duration-700 scale-150 group-hover:scale-100">
                      <Code2 size={80} />
                   </div>
                   
                   <div className="absolute top-4 left-4 flex gap-1.5 opacity-40">
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                      <div className="w-2 h-2 rounded-full bg-white/10" />
                   </div>

                   <button 
                    onClick={(e) => handleDelete(project.id, e)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/60 backdrop-blur-xl border border-white/5 flex items-center justify-center text-white/20 hover:text-red-400 hover:bg-black/90 transition-all opacity-0 group-hover:opacity-100 z-10"
                   >
                     <Trash2 size={16} />
                   </button>
                </div>

                <div className="p-6 flex justify-between items-center bg-gradient-to-b from-transparent to-white/[0.02]">
                  <div>
                    <h3 className="font-black text-xs text-white/80 group-hover:text-purple-400 transition-colors uppercase tracking-[0.2em] mb-1.5">{project.name}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-white/20 font-black uppercase tracking-widest">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                    <ExternalLink size={16} className="text-purple-400" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
