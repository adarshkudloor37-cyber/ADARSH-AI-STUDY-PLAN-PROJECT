import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, Lock, Mail, User } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { AUTH_HERO_IMAGE_URL } from '../data/studyData';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/studyStats';

export const Signup: React.FC = () => {
  const { signup } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState('B.Tech Computer Science & Engineering');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Enter your full name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Choose a password with at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setSubmitting(true);
    window.setTimeout(() => {
      signup({ name, email, program });
      setSubmitting(false);
      navigate('/dashboard');
    }, 350);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden canvas-backdrop grid lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-lg">
            <BrandMark />
          </Link>
          <Link
            to="/login"
            className="text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Sign in
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            Create student account
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Set up your StudyAI profile to organize materials, track quiz scores, and plan weekly study sessions.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-slate-200">
                Full name
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Deshmukh"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0A1630] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-slate-200">
                University email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@campus.edu"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0A1630] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-program" className="block text-sm font-medium text-slate-200">
                Degree program
              </label>
              <div className="relative mt-1.5">
                <GraduationCap className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="signup-program"
                  type="text"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0A1630] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-password" className="block text-sm font-medium text-slate-200">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 chars"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0A1630] py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="signup-confirm" className="block text-sm font-medium text-slate-200">
                  Confirm password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="signup-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0A1630] py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-[#060D1F] transition-all duration-150 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>{submitting ? 'Creating workspace…' : 'Create Account'}</span>
              {!submitting && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
              Sign in instead
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-500">
          Frontend workspace preview · Accounts are saved locally in your browser during this phase.
        </p>
      </div>

      <div className="relative hidden lg:block lg:col-span-6 h-full overflow-hidden border-l border-slate-800/80 bg-[#081124]">
        <img
          src={AUTH_HERO_IMAGE_URL}
          alt="Serene university study desk at night with soft lamp light and cyan architectural lighting"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/95 via-[#060D1F]/40 to-[#060D1F]/15"
          aria-hidden="true"
        />
        <div className="absolute bottom-12 left-10 right-10 max-w-lg">
          <p className="text-xs font-medium text-cyan-300">Built for Exam Readiness</p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
            One structured hub for notes, recall decks, quizzes, and weekly progress tracking.
          </h2>
          <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
            Keep every semester course aligned with clear weekly study targets and subject-level weak-topic highlights.
          </p>
        </div>
      </div>
    </div>
  );
};
