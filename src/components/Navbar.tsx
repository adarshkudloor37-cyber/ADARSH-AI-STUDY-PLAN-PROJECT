import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, UploadCloud } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from './Avatar';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, { section: string; title: string }> = {
  '/': { section: 'Workspace', title: 'Dashboard' },
  '/dashboard': { section: 'Workspace', title: 'Dashboard' },
  '/materials': { section: 'Workspace', title: 'Upload Materials' },
  '/summaries': { section: 'Workspace', title: 'AI Summaries' },
  '/flashcards': { section: 'Workspace', title: 'Flashcards' },
  '/quizzes': { section: 'Workspace', title: 'Practice Quizzes' },
  '/schedule': { section: 'Workspace', title: 'Study Schedule' },
  '/analytics': { section: 'Workspace', title: 'Performance Analytics' },
  '/profile': { section: 'Account', title: 'My Profile' },
  '/settings': { section: 'Account', title: 'Settings' },
};

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { profile } = useApp();
  const location = useLocation();
  const meta = ROUTE_TITLES[location.pathname] ?? { section: 'StudyAI', title: 'Workspace' };

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-800/80 bg-[#060D1F]/85 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 hover:bg-slate-800 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden sm:inline text-slate-500 whitespace-nowrap">{meta.section}</span>
          <span className="hidden sm:inline text-slate-700" aria-hidden="true">
            /
          </span>
          <span className="truncate font-display font-semibold text-white whitespace-nowrap">
            {meta.title}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {location.pathname !== '/materials' && (
          <Link
            to="/materials"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2 text-xs font-semibold text-[#060D1F] shadow-sm transition-all duration-150 hover:from-cyan-400 hover:to-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Upload Notes</span>
          </Link>
        )}

        <Link
          to="/profile"
          aria-label={`View profile for ${profile.name}`}
          className="flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-slate-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 shrink-0"
        >
          <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
          <span className="hidden md:inline text-sm font-medium text-slate-200 whitespace-nowrap">
            {profile.name.split(' ')[0]}
          </span>
        </Link>
      </div>
    </header>
  );
};
