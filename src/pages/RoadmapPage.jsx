import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Clock, GripVertical, Trash2 } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import TextDecode from '../components/motion/TextDecode';
import OdometerNumber from '../components/motion/OdometerNumber';
import DragLiftCard from '../components/motion/DragLiftCard';
import SwipeActionRow from '../components/motion/SwipeActionRow';
import AnimatedCheckmark from '../components/motion/AnimatedCheckmark';
import CollapseDelete from '../components/motion/CollapseDelete';

const STATUS_LABELS = {
  not_started: 'Not Started',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export default function RoadmapPage() {
  const {
    roadmapItems,
    updateRoadmapStatus,
    deleteRoadmapItem,
    completedRoadmapCount,
    roadmapProgressPct,
  } = useAtlas();

  const [expandedId, setExpandedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const cycleStatus = (item) => {
    const next =
      item.status === 'not_started'
        ? 'in_progress'
        : item.status === 'in_progress'
        ? 'completed'
        : 'not_started';
    updateRoadmapStatus(item.id, next);
  };

  return (
    <div className="w-[94%] max-w-[1600px] mx-auto py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Interactive Execution Plan
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold">
            <TextDecode text="Action Roadmap" />
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Drag cards to inspect, swipe right to complete, or use the status controls to
            track your team’s transformation milestones.
          </p>
        </div>

        <div className="surface-card rounded-2xl px-6 py-4 flex items-center gap-6">
          <div>
            <span className="text-xs text-[var(--text-muted)] block">Completed</span>
            <span className="text-2xl font-bold">
              <OdometerNumber value={completedRoadmapCount} /> / {roadmapItems.length}
            </span>
          </div>
          <div className="h-10 w-px bg-[var(--border-color)]" />
          <div>
            <span className="text-xs text-[var(--text-muted)] block">Progress</span>
            <span className="text-2xl font-bold text-[#245C4A] dark:text-[#D6AE65]">
              <OdometerNumber value={roadmapProgressPct} suffix="%" />
            </span>
          </div>
        </div>
      </div>

      {/* Roadmap List */}
      <div className="space-y-4">
        {roadmapItems.map((item) => {
          const isCompleted = item.status === 'completed';
          const isExpanded = expandedId === item.id;
          const isConfirmingDelete = confirmDeleteId === item.id;

          return (
            <CollapseDelete key={item.id} isVisible={true}>
              <SwipeActionRow
                onComplete={() => updateRoadmapStatus(item.id, 'completed')}
                onDelete={() => setConfirmDeleteId(item.id)}
              >
                <DragLiftCard className="surface-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <GripVertical className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-1 hidden sm:block" />
                      <AnimatedCheckmark
                        checked={isCompleted}
                        onClick={() =>
                          updateRoadmapStatus(
                            item.id,
                            isCompleted ? 'not_started' : 'completed'
                          )
                        }
                        ariaLabel={`Mark ${item.title} as completed`}
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#245C4A] dark:text-[#D6AE65]">
                            {item.pillar}
                          </span>
                          <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.timeline}
                          </span>
                        </div>
                        <h3
                          className={`font-editorial text-lg sm:text-xl font-bold ${
                            isCompleted ? 'line-through opacity-60' : ''
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-center">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#245C4A]/12 text-[#245C4A] dark:text-[#D6AE65]">
                        Impact: {item.impact}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                        Effort: {item.effort}
                      </span>

                      <button
                        type="button"
                        onClick={() => cycleStatus(item)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                          item.status === 'completed'
                            ? 'bg-[#245C4A] text-white'
                            : item.status === 'in_progress'
                            ? 'bg-[#D6AE65] text-[#173F35]'
                            : 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                        }`}
                      >
                        {STATUS_LABELS[item.status]}
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        aria-label="Expand details"
                        className="p-2 rounded-full hover:bg-[var(--bg-secondary)] transition-colors"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label="Delete action"
                        className="p-2 rounded-full text-[#D98268] hover:bg-[#D98268]/15 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Confirm Delete */}
                  {isConfirmingDelete && (
                    <div className="mt-4 pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-4 bg-[#D98268]/10 p-3 rounded-xl">
                      <span className="text-xs font-semibold text-[#D98268]">
                        Remove this action from your roadmap?
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-card)]"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteRoadmapItem(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#D98268] text-white"
                        >
                          Confirm Remove
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Expandable Description & Milestones */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-[var(--border-color)] space-y-3">
                          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.milestones.map((m, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 rounded-full text-xs bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                              >
                                • {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </DragLiftCard>
              </SwipeActionRow>
            </CollapseDelete>
          );
        })}
      </div>
    </div>
  );
}
