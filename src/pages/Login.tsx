import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { GlassButton } from '../components/GlassButton';
import { AUTH_HERO_IMAGE_URL } from '../data/studyData';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/studyStats';

export const Login: React.FC = () => {
  const { login, profile } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState(profile.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      setError('Enter a valid campus or personal email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Enter a password with at least 6 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    window.setTimeout(() => {
      login(email);
      setSubmitting(false);
      navigate('/dashboard');
    }, 320);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-white grid lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link to="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 rounded-lg">
            <BrandMark />
          </Link>
          <Link
            to="/signup"
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors whitespace-nowrap"
          >
            Create account
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-12">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Sign in to access your StudyAI courses, notes library, practice quizzes, and adaptive schedule.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative mt-2">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@campus.edu"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <span className="text-xs text-slate-400">Demo: any 6+ characters</span>
              </div>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-11 text-sm text-[#0F172A] placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                />
                <GlassButton
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="!absolute right-1.5 top-1/2 -translate-y-1/2 !h-8 !w-8 !rounded-lg"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </GlassButton>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600/30"
                />
                <span>Keep me signed in</span>
              </label>
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}

            <GlassButton type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              <span>{submitting ? 'Signing in…' : 'Sign in to Dashboard'}</span>
              {!submitting && <ArrowRight className="h-4 w-4" />}
            </GlassButton>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to StudyAI?{' '}
            <Link to="/signup" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              Create a student account
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-400">
          Frontend workspace preview · Authentication connects to a backend service in a later capstone phase.
        </p>
      </div>

      <div className="relative hidden lg:block lg:col-span-6 h-full overflow-hidden border-l border-slate-200 bg-[#F8FAFC]">
        <img
          src={AUTH_HERO_IMAGE_URL}
          alt="Bright sunlit minimalist university study desk with soft royal blue and cyan prism light reflections"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-12 left-10 right-10 max-w-lg">
          <p className="text-xs font-semibold text-cyan-300">Personalized Learning Workspace</p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
            Organize lecture notes, spot weak topics early, and prepare for exams with calm structure.
          </h2>
          <p className="mt-3 text-sm text-white/85 leading-relaxed">
            Built for university coursework across Operating Systems, Database Systems, Algorithms, Computer Networks, and Machine Learning.
          </p>
        </div>
      </div>
    </div>
  );
};
