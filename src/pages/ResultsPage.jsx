import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Sparkles, TrendingUp } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { PILLARS } from '../data/atlasData';
import TextDecode from '../components/motion/TextDecode';
import OdometerNumber from '../components/motion/OdometerNumber';

export default function ResultsPage() {
  const { results, navigate } = useAtlas();

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (results.overallScore / 100) * circumference;

  return (
    <div className="w-[94%] max-w-[1600px] mx-auto py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Diagnostic Report
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold">
            <TextDecode text="Digital Readiness Results" />
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate('roadmap')}
          className="px-6 py-3.5 rounded-full bg-[#173F35] hover:bg-[#245C4A] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg self-start md:self-auto"
        >
          View Action Roadmap
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {results.isSample && (
        <div className="rounded-2xl bg-[#D6AE65]/15 border border-[#D6AE65]/40 p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#D6AE65] shrink-0 mt-0.5" />
          <div className="text-sm">
            <span className="font-semibold">Illustrative Sample Results: </span>
            <span className="text-[var(--text-secondary)]">
              These figures are illustrative sample data, not a validated assessment.{' '}
              <button
                type="button"
                onClick={() => navigate('assessment')}
                className="underline font-semibold text-[var(--text-primary)]"
              >
                Complete the guided assessment
              </button>{' '}
              to generate your organisation’s live diagnostic.
            </span>
          </div>
        </div>
      )}

      {/* Top Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 surface-neu rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-8">
          <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
            <svg className="w-40 h-40 -rotate-90" viewBox="0 0 152 152">
              <circle
                cx="76"
                cy="76"
                r={radius}
                stroke="var(--border-color)"
                strokeWidth="12"
                fill="none"
              />
              <motion.circle
                cx="76"
                cy="76"
                r={radius}
                stroke="#245C4A"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">
                <OdometerNumber value={results.overallScore} />
              </span>
              <span className="text-xs text-[var(--text-muted)]">/ 100</span>
            </div>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#245C4A]/15 text-[#245C4A] dark:text-[#D6AE65]">
              {results.maturityLevel} Maturity
            </span>
            <h2 className="font-editorial text-2xl font-bold pt-1">Diagnostic Summary</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {results.summary}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 surface-card rounded-3xl p-8 space-y-5">
          <h2 className="font-editorial text-2xl font-bold">Domain Performance Breakdown</h2>
          <div className="space-y-4">
            {PILLARS.map((pillar) => {
              const score = results.pillarScores[pillar.id] || 0;
              return (
                <div key={pillar.id} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{pillar.name}</span>
                    <span className="font-metric font-bold">{score}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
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
      </div>

      {/* Strengths & Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="surface-card rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-[#245C4A] dark:text-[#D6AE65]">
            <TrendingUp className="w-5 h-5" />
            <h3 className="font-editorial text-2xl font-bold">Organisational Strengths</h3>
          </div>
          <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
            {results.strengths.map((s, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#245C4A] dark:text-[#D6AE65] shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-[#D98268]">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-editorial text-2xl font-bold">
              Improvement Opportunities
            </h3>
          </div>
          <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
            {results.opportunities.map((o, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D98268] shrink-0 mt-0.5" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
