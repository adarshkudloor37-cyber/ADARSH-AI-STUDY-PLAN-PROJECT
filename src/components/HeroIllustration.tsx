import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BookOpen, CheckCircle2, GraduationCap, TrendingUp } from 'lucide-react';

const CHART_BARS = [42, 64, 54, 78, 68, 92, 84];

export const HeroIllustration: React.FC = () => {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const layerDeepX = useTransform(springX, [-1, 1], [-8, 8]);
  const layerDeepY = useTransform(springY, [-1, 1], [-6, 6]);
  const layerMidX = useTransform(springX, [-1, 1], [10, -10]);
  const layerMidY = useTransform(springY, [-1, 1], [8, -8]);
  const layerTopX = useTransform(springX, [-1, 1], [-14, 14]);
  const layerTopY = useTransform(springY, [-1, 1], [9, -9]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive illustration showing floating study cards, progress charts, mathematical formulas, and learning tools"
      className="relative mx-auto w-full max-w-[580px] sm:h-[500px] select-none"
    >
      {/* Ambient soft gradient orb */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-500/14 via-cyan-400/14 to-transparent blur-3xl"
      />

      {/* Subtle concentric orbits */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="hidden sm:block absolute inset-0 h-full w-full pointer-events-none opacity-65"
      >
        <defs>
          <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="250" r="198" stroke="url(#orbitStroke)" strokeWidth="1" strokeDasharray="5 7" fill="none" />
        <circle cx="250" cy="250" r="142" stroke="url(#orbitStroke)" strokeWidth="1" fill="none" />
      </svg>

      {/* Drifting subtle glowing particles — placed clear of formulas */}
      <span aria-hidden="true" className="hidden sm:block animate-drift absolute left-[8%] top-[30%] h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_12px_rgba(6,182,212,0.5)]" />
      <span aria-hidden="true" className="hidden sm:block animate-drift absolute right-[5%] top-[10%] h-2 w-2 rounded-full bg-blue-600/75 shadow-[0_0_12px_rgba(37,99,235,0.45)]" style={{ animationDelay: '1.2s' }} />
      <span aria-hidden="true" className="hidden sm:block animate-drift absolute left-[12%] bottom-[26%] h-1.5 w-1.5 rounded-full bg-blue-500/70" style={{ animationDelay: '2.1s' }} />
      <span aria-hidden="true" className="hidden sm:block animate-drift absolute right-[6%] bottom-[34%] h-2 w-2 rounded-full bg-cyan-500/75 shadow-[0_0_10px_rgba(6,182,212,0.45)]" style={{ animationDelay: '0.7s' }} />

      {/* Floating mathematical formulas — clearly positioned in open canvas */}
      <motion.span
        aria-hidden="true"
        style={{ x: layerTopX, y: layerTopY }}
        className="hidden sm:block animate-float-slow absolute left-[6%] top-[6%] font-mono text-xs sm:text-sm font-medium text-blue-600/60"
      >
        ∇L(θ) = 0
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ x: layerDeepX, y: layerDeepY }}
        className="hidden sm:block animate-float-alt absolute right-[13%] top-[5%] font-mono text-xs sm:text-sm font-medium text-cyan-600/65"
      >
        O(n log n)
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ x: layerMidX, y: layerMidY }}
        className="hidden sm:block animate-float-slow absolute left-[6%] bottom-[5%] font-mono text-xs font-medium text-slate-500/75"
      >
        P(A | B) = P(B | A)P(A) / P(B)
      </motion.span>

      {/* Central main study overview card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: layerDeepX, y: layerDeepY }}
        className="relative sm:absolute sm:left-1/2 sm:top-1/2 mx-auto w-full sm:w-[320px] sm:-translate-x-1/2 sm:-translate-y-1/2 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.1),0_4px_16px_rgba(37,99,235,0.06)] backdrop-blur-md z-10"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-slate-900">Study Overview</p>
              <p className="text-[11px] text-slate-500">Semester 6 · 5 courses</p>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-emerald-600 tabular-nums">+12%</span>
        </div>

        {/* Mini animated progress chart */}
        <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-slate-100 p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
            <span>Weekly mastery rhythm</span>
            <span className="font-mono font-semibold text-slate-700 tabular-nums">84% avg</span>
          </div>
          <div className="flex h-24 items-end justify-between gap-2">
            {CHART_BARS.map((height, idx) => (
              <motion.div
                key={idx}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.25 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                className={`flex-1 rounded-t-md ${
                  idx === 5
                    ? 'bg-gradient-to-t from-blue-600 to-cyan-400'
                    : idx >= 3
                      ? 'bg-blue-500/75'
                      : 'bg-blue-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mastery bar */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium">Operating Systems</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">86%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '86%' }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
            />
          </div>
        </div>
      </motion.div>

      {/* Desktop satellite cards — strictly positioned outside central card text */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: layerMidX, y: layerMidY }}
        className="hidden sm:block animate-float-slow absolute right-[-6px] top-[14%] w-[184px] rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.09)] backdrop-blur-md z-20"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <BookOpen className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-900">Chapter Digest</p>
            <p className="text-[11px] text-slate-500">4 key takeaways</p>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-blue-100" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
          <div className="h-1.5 w-3/5 rounded-full bg-cyan-100" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -24, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: layerTopX, y: layerTopY }}
        className="hidden sm:block animate-float-alt absolute left-[-6px] bottom-[15%] w-[186px] rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.09)] backdrop-blur-md z-20"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-900">Quiz Score: 92%</p>
            <p className="text-[11px] text-slate-500">Database Indexing</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: layerDeepX, y: layerMidY }}
        className="hidden sm:flex absolute right-[2%] bottom-[6%] items-center gap-2.5 rounded-xl border border-blue-100 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(37,99,235,0.1)] z-20"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
          <TrendingUp className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-900">Weak Topic Flagged</p>
          <p className="text-[11px] text-slate-500">Review Bias-Variance</p>
        </div>
      </motion.div>

      {/* Clean non-overlapping mobile stack below overview card */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:hidden">
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <p className="text-xs font-semibold text-slate-900">Chapter Digest</p>
          <p className="mt-0.5 text-[11px] text-slate-500">4 key takeaways</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <p className="text-xs font-semibold text-slate-900">Quiz Score: 92%</p>
          <p className="mt-0.5 text-[11px] text-slate-500">Database Indexing</p>
        </div>
      </div>
    </div>
  );
};
