import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, UploadCloud } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from './Avatar';
import { GlassButton, GlassLink } from './GlassButton';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, { section: string; title: string }> = {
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
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/85 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-3">
        <GlassButton
          variant="secondary"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden h-10 w-10 shrink-0"
        >
          <Menu className="h-5 w-5" />
        </GlassButton>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden sm:inline text-slate-400 whitespace-nowrap">{meta.section}</span>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">
            /
          </span>
          <span className="truncate font-display font-semibold text-[#0F172A] whitespace-nowrap">
            {meta.title}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {location.pathname !== '/materials' && (
          <GlassLink
            to="/materials"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Upload Notes</span>
          </GlassLink>
        )}

        <GlassLink
          to="/profile"
          variant="secondary"
          size="sm"
          aria-label={`View profile for ${profile.name}`}
          className="!py-1 !pl-1.5 !pr-3"
        >
          <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
          <span className="hidden md:inline text-sm font-medium text-slate-800 whitespace-nowrap">
            {profile.name.split(' ')[0]}
          </span>
        </GlassLink>
      </div>
    </header>
  );
};
