import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarClock,
  CheckSquare,
  FileText,
  Layers,
  Menu,
  UploadCloud,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { HeroIllustration } from '../components/HeroIllustration';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { GlassAnchor, GlassButton, GlassLink } from '../components/GlassButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

const FEATURES = [
  {
    icon: FileText,
    title: 'AI Study Material Summaries',
    description:
      'Turn lengthy lecture PDFs, slide decks, and seminar notes into concise chapter digests with structured key takeaways.',
  },
  {
    icon: Layers,
    title: 'Smart Flashcards',
    description:
      'Review core definitions and concepts with interactive flip decks and track mastered cards as you revise for exams.',
  },
  {
    icon: CheckSquare,
    title: 'AI-Powered Quizzes',
    description:
      'Check comprehension across every course with instant feedback, answer explanations, and saved attempt history.',
  },
  {
    icon: CalendarClock,
    title: 'Personalized Study Schedule',
    description:
      'Organize focused weekly study blocks that prioritize weaker subjects and keep you steadily aligned with exam dates.',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Spot weak topics early with clear subject mastery bars, weekly study hour comparisons, and quiz score trends.',
  },
  {
    icon: Bot,
    title: 'Intelligent Learning Assistance',
    description:
      'Keep every study resource, revision checklist, and progress insight unified inside one distraction-free academic workspace.',
  },
];

const STEPS = [
  {
    number: '01',
    icon: UploadCloud,
    title: 'Upload Study Materials',
    description:
      'Add lecture PDFs, slide decks, DOCX sheets, or quick notes into your organized semester library.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'AI Analyses Your Learning Content',
    description:
      'Structure complex chapters into readable outlines, highlighted concepts, and topic checkpoints.',
  },
  {
    number: '03',
    icon: Layers,
    title: 'Practice with Smart Quizzes and Flashcards',
    description:
      'Reinforce retention through active recall decks and instant-feedback practice assessments.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Track Progress and Improve Performance',
    description:
      'Monitor weekly study hours, review weak areas, and adapt your schedule before finals arrive.',
  },
];

export const Landing: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="home" className="min-h-screen bg-white text-[#0F172A]">
      {/* Sticky Transparent-White Animated Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/90 border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] backdrop-blur-md'
            : 'bg-white/75 border-b border-transparent backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#home" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 rounded-lg">
            <BrandMark />
          </a>

          <nav aria-label="Landing navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-underline whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <GlassLink to="/login" variant="ghost" size="sm">
              <span>Login</span>
            </GlassLink>
            <GlassLink to="/signup" variant="primary" size="sm">
              <span>Get Started</span>
            </GlassLink>
          </div>

          <GlassButton
            variant="secondary"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden h-10 w-10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </GlassButton>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-5 py-4 space-y-2.5 shadow-lg">
            {NAV_LINKS.map((link) => (
              <GlassAnchor
                key={link.href}
                href={link.href}
                variant="ghost"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
                className="!justify-start"
              >
                <span>{link.label}</span>
              </GlassAnchor>
            ))}
            <div className="flex flex-col gap-2.5 pt-3 border-t border-slate-100">
              <GlassLink
                to="/login"
                variant="secondary"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Login</span>
              </GlassLink>
              <GlassLink
                to="/signup"
                variant="primary"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Get Started</span>
              </GlassLink>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-ambient relative overflow-hidden">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-semibold text-blue-600"
            >
              StudyAI · Personalized Learning Platform
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] text-[#0F172A] [text-wrap:balance]"
            >
              Learn Smarter.{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Achieve More.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600"
            >
              Your personal AI-powered learning companion that transforms the way you study, practice and achieve your academic goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <GlassLink to="/signup" variant="primary" size="lg">
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </GlassLink>
              <GlassAnchor href="#features" variant="secondary" size="lg">
                <span>Explore Features</span>
              </GlassAnchor>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1.5 pt-2 text-xs text-slate-500"
            >
              <span>Structured course workspace</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>Flashcards &amp; practice quizzes</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <Link to="/dashboard" className="font-medium text-blue-600 hover:text-blue-700">
                Preview Student Dashboard →
              </Link>
            </motion.div>
          </div>

          {/* Right Animated Illustration Column */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-[#F8FAFC] border-y border-slate-200/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-blue-600">Core Capabilities</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
              Everything you need to study with focus and structure
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Six connected learning tools built inside one calm workspace so you spend less time organizing notes and more time mastering concepts.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="surface-card surface-card-hover rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#0F172A]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold text-blue-600">How It Works</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              From raw lecture notes to exam readiness
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              A clear four-step study workflow designed around active recall and measurable improvement.
            </p>
          </motion.div>

          <div className="relative mt-14">
            {/* Animated connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-[12.5%] right-[12.5%] top-[28px] h-[2px] bg-slate-100 overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative flex flex-col items-start lg:items-center lg:text-center"
                  >
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.1)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-mono text-xs font-semibold text-cyan-600 tabular-nums">
                      Step {step.number}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* About / Platform Snapshot Section */}
      <section id="about" className="bg-[#F8FAFC] border-t border-slate-200/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-sm font-semibold text-blue-600">About StudyAI</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
                Designed as a calm, modern workspace for university students
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Built as a capstone engineering project, StudyAI brings lecture libraries, chapter digests, flashcard decks, practice quizzes, study schedules, and course analytics together under one consistent interface.
              </p>
              <p className="text-xs text-slate-500">
                This frontend release showcases the complete UI architecture and navigation with sample academic data; automated AI processing connects in a later milestone.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <GlassLink to="/login" variant="primary" size="lg">
                  <span>Open Student Workspace</span>
                  <ArrowRight className="h-4 w-4" />
                </GlassLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
              {[
                { value: 11, suffix: '', label: 'Connected Pages', sub: 'Instant client routing' },
                { value: 6, suffix: '', label: 'Study Tools', sub: 'Notes to analytics' },
                { value: 4, suffix: ' Steps', label: 'Learning Flow', sub: 'Upload to mastery' },
                { value: 100, suffix: '%', label: 'Responsive UI', sub: 'Desktop to mobile' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="surface-card rounded-2xl p-6"
                >
                  <p className="font-display text-3xl sm:text-4xl font-bold text-blue-600">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-[#0F172A]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{stat.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <BrandMark />
            <span className="text-xs text-slate-500">· Academic Capstone Workspace</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">
              How It Works
            </a>
            <Link to="/login" className="hover:text-blue-600 transition-colors">
              Login
            </Link>
            <Link to="/signup" className="hover:text-blue-600 transition-colors">
              Sign Up
            </Link>
            <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
