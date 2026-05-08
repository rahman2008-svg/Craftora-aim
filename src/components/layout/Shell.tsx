import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Sparkles, Code2, Settings, Github, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export function Shell() {
  const location = useLocation();
  const isEditor = location.pathname.startsWith('/editor');

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg">
      {/* Sidebar */}
      {!isEditor && (
        <aside className="w-20 border-r border-brand-border bg-brand-sidebar flex flex-col z-50 items-center py-6">
          <div className="mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Zap size={20} className="text-white fill-white" />
            </div>
          </div>

          <nav className="flex-1 flex flex-col items-center gap-6">
            <NavItem to="/dashboard" icon={<LayoutDashboard size={24} />} label="Dashboard" />
            <NavItem to="/generator" icon={<Sparkles size={24} />} label="AI Generator" />
          </nav>

          <div className="mt-auto pb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20 hover:text-white/40 transition">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
  return (
    <NavLink
      to={to}
      title={label}
      className={({ isActive }) => cn(
        "p-3 rounded-xl transition-all duration-300 relative group",
        isActive 
          ? "bg-purple-600/10 text-purple-400 shadow-[0_0_15px_rgba(147,51,234,0.1)]" 
          : "text-white/30 hover:text-white/60 hover:bg-white/5"
      )}
    >
      <span className="transition-transform group-active:scale-90">{icon}</span>
      {/* Tooltip or Label - purely visual in this slim sidebar */}
    </NavLink>
  );
}
