import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Sparkles,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { PILLARS, TEAM_AVATARS } from '../data/atlasData';
import TextDecode from '../components/motion/TextDecode';
import OdometerNumber from '../components/motion/OdometerNumber';
import AvatarFanout from '../components/motion/AvatarFanout';

export default function DashboardPage() {
  const {
    profile,
    results,
    assessmentProgressPct,
    assessmentCompleted,
    roadmapItems,
    completedRoadmapCount,
    roadmapProgressPct,
    navigate,
  } = useAtlas();

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (results.overallScore / 100) * circumference;

  return (
    <div className="w-[94%] max-w-[1600px] mx-auto py-10 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Overview Dashboard
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold">
            <TextDecode text={`Welcome back, ${profile.orgName}`} />
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Track your digital readiness, domain maturity, and active transformation
            milestones.
          </p>
        </div>

        <AvatarFanout avatars={TEAM_AVATARS} label="Transformation Team" />
      </div>

      {/* Asymmetrical Top Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Readiness Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5 surface-neu rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Digital Readiness Score
              </span>
              {results.isSample && (
                <span className="ml-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D6AE65]/20 text-[#D6AE65]">
                  Illustrative Sample
                </span>
              )}
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#245C4A]/15 text-[#245C4A] dark:text-[#D6AE65]">
              {results.maturityLevel}
            </span>
          </div>

          <div className="flex items-center gap-7">
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 132 132">
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke="var(--border-color)"
                  strokeWidth="10"
                  fill="none"
                />
                <motion.circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke="#245C4A"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">
                  <OdometerNumber value={results.overallScore} />
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">out of 100</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {results.summary}
              </p>
              <button
                type="button"
                onClick={() => navigate(assessmentCompleted ? 'results' : 'assessment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] dark:text-[#D6AE65] hover:underline"
              >
                {assessmentCompleted ? 'View Full Diagnostic' : 'Complete Your Assessment'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Middle Stat Column */}
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          <div className="surface-card rounded-3xl p-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Assessment Progress
              </span>
              <div className="text-4xl font-bold">
                <OdometerNumber value={assessmentProgressPct} suffix="%" />
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {assessmentCompleted ? 'All 15 questions completed' : '15-question diagnostic'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('assessment')}
              className="px-4 py-2.5 rounded-full bg-[#173F35] text-white text-xs font-semibold hover:bg-[#245C4A] transition-colors"
            >
              {assessmentCompleted ? 'Retake' : 'Continue'}
            </button>
          </div>

          <div className="surface-card rounded-3xl p-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Roadmap Completion
              </span>
              <div className="text-4xl font-bold text-[#D98268]">
                <OdometerNumber value={roadmapProgressPct} suffix="%" />
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {completedRoadmapCount} of {roadmapItems.length} actions completed
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('roadmap')}
              className="px-4 py-2.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] text-xs font-semibold hover:opacity-85 transition-opacity"
            >
              Open Plan
            </button>
          </div>
        </div>

        {/* Organisation Profile Card */}
        <div className="lg:col-span-3 surface-card rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                NGO Profile
              </span>
              <Building2 className="w-4 h-4 text-[#245C4A] dark:text-[#D6AE65]" />
            </div>
            <h3 className="font-editorial text-xl font-bold">{profile.orgName}</h3>
            <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D98268]" />
              {profile.location}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {profile.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="w-full py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-semibold hover:bg-[var(--bg-secondary)] transition-colors"
          >
            Edit Organisation Profile
          </button>
        </div>
      </div>

      {/* Domain Performance & Strengths/Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 surface-card rounded-3xl p-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-bold">Domain-Level Performance</h2>
            <span className="text-xs text-[var(--text-muted)]">Score out of 100</span>
          </div>
          <div className="space-y-4">
            {PILLARS.map((pillar) => {
              const score = results.pillarScores[pillar.id] || 0;
              return (
                <div key={pillar.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{pillar.name}</span>
                    <span className="font-metric font-bold">{score}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${score}%` }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: pillar.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-6">
          <div className="surface-card rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#245C4A] dark:text-[#D6AE65]">
              <TrendingUp className="w-5 h-5" />
              <h3 className="font-editorial text-xl font-bold">Key Strengths</h3>
            </div>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              {results.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#245C4A] dark:text-[#D6AE65] shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#D98268]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-editorial text-xl font-bold">Improvement Opportunities</h3>
            </div>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              {results.opportunities.map((o, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#D98268] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
