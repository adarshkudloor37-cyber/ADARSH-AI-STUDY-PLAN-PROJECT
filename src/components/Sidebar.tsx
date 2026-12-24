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
        className={({ isActive }) =>
          `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
            isActive
              ? 'bg-gradient-to-r from-cyan-500/18 to-blue-600/12 text-white border border-cyan-400/25'
              : 'text-slate-400 border border-transparent hover:bg-slate-800/55 hover:text-slate-100'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'
              }`}
            />
            <span className="truncate">{item.label}</span>
          </>
        )}
      </NavLink>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#081124] border-r border-slate-800/80">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between px-5 border-b border-slate-800/70">
        <NavLink
          to="/dashboard"
          onClick={onCloseMobile}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-lg"
        >
          <BrandMark />
        </NavLink>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800/70 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main navigation */}
      <nav aria-label="Primary navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div className="space-y-1">
          <p className="px-3 pb-1.5 text-xs font-medium text-slate-500">Workspace</p>
          {PRIMARY_LINKS.map(renderNavItem)}
        </div>

        <div className="space-y-1 pt-2 border-t border-slate-800/70">
          <p className="px-3 pb-1.5 pt-2 text-xs font-medium text-slate-500">Account</p>
          {ACCOUNT_LINKS.map(renderNavItem)}
          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors duration-150 hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <LogOut className="h-[18px] w-[18px] shrink-0 text-slate-500 group-hover:text-rose-300 transition-colors" />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Student summary footer */}
      <div className="shrink-0 p-4 border-t border-slate-800/70">
        <NavLink
          to="/profile"
          onClick={onCloseMobile}
          className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-100">{profile.name}</p>
            <p className="truncate text-xs text-slate-400">{profile.semester}</p>
          </div>
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-[#040914]/75 backdrop-blur-xs"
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
