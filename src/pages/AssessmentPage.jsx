import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ASSESSMENT_QUESTIONS, PILLARS } from '../data/atlasData';
import TextDecode from '../components/motion/TextDecode';
import AnimatedCheckmark from '../components/motion/AnimatedCheckmark';

export default function AssessmentPage() {
  const { answers, setAnswer, completeAssessment, navigate } = useAtlas();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [justCompleted, setJustCompleted] = useState(false);

  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const currentPillar = PILLARS.find((p) => p.id === currentQuestion.pillarId);
  const selectedScore = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((currentIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100);

  const handleNext = () => {
    if (currentIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      completeAssessment();
      setJustCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  if (justCompleted) {
    return (
      <div className="w-[94%] max-w-[900px] mx-auto py-20 text-center space-y-6">
        <div className="flex justify-center">
          <AnimatedCheckmark checked size={72} ariaLabel="Assessment completed" />
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold">
          <TextDecode text="Assessment Complete" />
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
          Your digital readiness diagnostic has been calculated across all 5 pillars.
          Explore your personalised results and prioritised action roadmap.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('results')}
            className="px-7 py-3.5 rounded-full bg-[#173F35] hover:bg-[#245C4A] text-white font-semibold inline-flex items-center gap-2 shadow-lg"
          >
            View Readiness Results
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setJustCompleted(false)}
            className="px-7 py-3.5 rounded-full border border-[var(--border-color)] font-semibold hover:bg-[var(--bg-secondary)]"
          >
            Review Answers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[94%] max-w-[1400px] mx-auto py-10 space-y-8">
      {/* Header & Progress */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Guided Diagnostic • {answeredCount}/{ASSESSMENT_QUESTIONS.length} Answered
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold">
            <TextDecode text="Digital Readiness Assessment" />
          </h1>
        </div>
        <div className="w-full lg:w-80 space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-[var(--text-muted)]">
              Question {currentIndex + 1} of {ASSESSMENT_QUESTIONS.length}
            </span>
            <span className="font-metric text-[#245C4A] dark:text-[#D6AE65]">
              {progressPct}%
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              className="h-full bg-[#245C4A] dark:bg-[#D6AE65] rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Domain Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {PILLARS.map((pillar) => {
          const isCurrent = pillar.id === currentQuestion.pillarId;
          const firstIdx = ASSESSMENT_QUESTIONS.findIndex((q) => q.pillarId === pillar.id);
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setCurrentIndex(firstIdx)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                isCurrent
                  ? 'bg-[#173F35] text-white shadow-md'
                  : 'surface-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {pillar.shortName}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
          className="surface-card rounded-3xl p-7 sm:p-10 space-y-8"
        >
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#245C4A]/12 text-[#245C4A] dark:text-[#D6AE65]">
              {currentPillar?.name}
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedScore === opt.score;
              return (
                <motion.button
                  key={opt.score}
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setAnswer(currentQuestion.id, opt.score)}
                  className={`p-5 rounded-2xl border text-left transition-all flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#173F35] text-white border-[#173F35] shadow-lg'
                      : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[#245C4A]'
                  }`}
                >
                  <div className="space-y-1">
                    <span
                      className={`text-[11px] font-metric uppercase tracking-wider ${
                        isSelected ? 'text-[#D6AE65]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      Level {opt.score}
                    </span>
                    <p className="text-sm sm:text-base font-medium leading-relaxed">
                      {opt.label}
                    </p>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-[#D6AE65] shrink-0 mt-1" />
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-5 py-3 rounded-full border border-[var(--border-color)] text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-40 hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-7 py-3 rounded-full bg-[#173F35] hover:bg-[#245C4A] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-md transition-all"
            >
              {currentIndex === ASSESSMENT_QUESTIONS.length - 1
                ? 'Finish & View Results'
                : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
