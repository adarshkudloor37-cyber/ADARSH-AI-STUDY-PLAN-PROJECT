import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  CalendarClock,
  CheckSquare,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  Settings,
  UploadCloud,
  User,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Avatar } from './Avatar';
import { GlassButton } from './GlassButton';
import { useApp } from '../context/AppContext';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const PRIMARY_LINKS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Upload Materials', to: '/materials', icon: UploadCloud },
  { label: 'AI Summaries', to: '/summaries', icon: FileText },
  { label: 'Flashcards', to: '/flashcards', icon: Layers },
  { label: 'Practice Quizzes', to: '/quizzes', icon: CheckSquare },
  { label: 'Study Schedule', to: '/schedule', icon: CalendarClock },
  { label: 'Performance Analytics', to: '/analytics', icon: BarChart3 },
];

const ACCOUNT_LINKS = [
  { label: 'My Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { profile, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onCloseMobile();
    navigate('/login');
  };

  const handlePointerGlow = (event: React.MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const renderNavItem = (item: {
    label: string;
    to: string;
    icon: React.FC<{ className?: string }>;
  }) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={onCloseMobile}
        onMouseMove={handlePointerGlow}
        className={({ isActive }) =>
          `glass-btn group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
            isActive
              ? 'glass-btn-primary'
              : 'glass-btn-ghost text-slate-600'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'
              }`}
            />
            <span className="truncate">{item.label}</span>
          </>
        )}
      </NavLink>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-white via-[#F8FAFC]/90 to-[#F1F5F9]/75 border-r border-slate-200/80 backdrop-blur-md">
      <div className="flex h-16 shrink-0 items-center justify-between px-5 border-b border-slate-200/70">
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 rounded-lg"
        >
          <BrandMark />
        </NavLink>
        <GlassButton
          variant="ghost"
          size="icon"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden"
        >
          <X className="h-5 w-5" />
        </GlassButton>
      </div>

      <nav aria-label="Primary navigation" className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
        <div className="space-y-2">
          <p className="px-2 pb-0.5 text-xs font-medium text-slate-400">Workspace</p>
          {PRIMARY_LINKS.map(renderNavItem)}
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-200/70">
          <p className="px-2 pb-0.5 pt-1 text-xs font-medium text-slate-400">Account</p>
          {ACCOUNT_LINKS.map(renderNavItem)}
          <GlassButton
            variant="danger"
            fullWidth
            onClick={handleLogout}
            className="!justify-start !px-3.5 !py-2.5 !text-sm !font-medium"
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            <span>Logout</span>
          </GlassButton>
        </div>
      </nav>

      <div className="shrink-0 p-3.5 border-t border-slate-200/70">
        <NavLink
          to="/profile"
          onClick={onCloseMobile}
          onMouseMove={handlePointerGlow}
          className="glass-btn glass-btn-secondary flex items-center gap-3 rounded-xl p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40"
        >
          <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#0F172A]">{profile.name}</p>
            <p className="truncate text-xs text-slate-500">{profile.semester}</p>
          </div>
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
