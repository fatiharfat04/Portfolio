import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Pencil } from 'lucide-react';
import { TimelineItem } from '../types/portfolio';
import { FlowerDoodle, SketchUnderline } from './Doodles';

interface ExperienceSectionProps {
  timeline: TimelineItem[];
  onManageTimeline: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  timeline,
  onManageTimeline,
}) => {
  const [filter, setFilter] = useState<'all' | 'experience' | 'education'>('all');

  const items =
    filter === 'all' ? timeline : timeline.filter((item) => item.type === filter);

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 05 · Journey Log
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3B2F]">
                Experience &amp; Education
              </h2>
              <FlowerDoodle className="w-7 h-7 shrink-0" />
            </div>
            <SketchUnderline className="w-52 h-3 mt-1" />
          </div>

          <button
            type="button"
            onClick={onManageTimeline}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            <span>Manage Timeline</span>
          </button>
        </div>

        {/* Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter timeline entries"
          className="mb-10 flex flex-wrap gap-2"
        >
          {[
            { id: 'all', label: 'All Entries' },
            { id: 'experience', label: 'Experience' },
            { id: 'education', label: 'Education' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id as 'all' | 'experience' | 'education')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[#1E3B2F] text-[#F5F0E6] border-[#1E3B2F]'
                  : 'bg-[#FBF8F1] text-[#1E3B2F] border-[#1E3B2F]/25 hover:border-[#1E3B2F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hand-Drawn Timeline */}
        <div className="relative pl-8 sm:pl-11">
          {/* Hand-drawn dashed ink spine */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-3.5 sm:left-5 w-3 h-full"
            preserveAspectRatio="none"
          >
            <line
              x1="6"
              y1="0"
              x2="6"
              y2="100%"
              stroke="#1E3B2F"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-6">
            {items.map((item, idx) => {
              const isExperience = item.type === 'experience';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Node Marker on Timeline Spine */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-8 sm:-left-11 top-5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1E3B2F] shadow-[2px_2px_0px_#1E3B2F] ${
                      isExperience ? 'bg-[#C8B48A]' : 'bg-[#FBF8F1]'
                    }`}
                  >
                    {isExperience ? (
                      <Briefcase className="w-4 h-4 text-[#1E3B2F]" />
                    ) : (
                      <GraduationCap className="w-4 h-4 text-[#1E3B2F]" />
                    )}
                  </div>

                  {/* Card */}
                  <div className="sketch-card-soft p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#4E593E] tabular-nums">
                        {isExperience ? 'Experience' : 'Education'} · {item.period}
                      </span>
                    </div>

                    <h3 className="mt-1 font-display text-xl font-bold text-[#1E3B2F]">
                      {item.roleOrMajor}
                    </h3>
                    <p className="text-sm font-semibold text-[#4E593E]">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#1E3B2F]/85">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
