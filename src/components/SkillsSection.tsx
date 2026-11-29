import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pencil } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillCategory, SkillItem, SkillLevel } from '../types/portfolio';
import { SketchUnderline, StarDoodle } from './Doodles';
import { SkillIcon } from './SkillIcon';

interface SkillsSectionProps {
  skills: SkillItem[];
  onEdit: () => void;
}

const LEVEL_DOTS: Record<SkillLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Proficient: 3,
  Advanced: 4,
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, onEdit }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const visibleCategories =
    selectedCategory === 'All' ? SKILL_CATEGORIES : [selectedCategory];

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 03 · Sticker Sheet
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3B2F]">
                Skills &amp; Toolkit
              </h2>
              <StarDoodle className="w-6 h-6 shrink-0" />
            </div>
            <SketchUnderline className="w-40 h-3 mt-1" />
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            <span>Manage Skills</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === 'All'
                ? 'bg-[#1E3B2F] text-[#F5F0E6] border-[#1E3B2F]'
                : 'bg-[#FBF8F1] text-[#1E3B2F] border-[#1E3B2F]/25 hover:border-[#1E3B2F]'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'bg-[#1E3B2F] text-[#F5F0E6] border-[#1E3B2F]'
                  : 'bg-[#FBF8F1] text-[#1E3B2F] border-[#1E3B2F]/25 hover:border-[#1E3B2F]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grouped Skill Sticker Boards */}
        <div className="space-y-8">
          {visibleCategories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            if (categorySkills.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="sketch-card-soft p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4 mb-4 pb-2.5 border-b border-dashed border-[#1E3B2F]/20">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1E3B2F]">
                    {category}
                  </h3>
                  <span className="font-hand text-xl text-[#4E593E] tabular-nums">
                    {categorySkills.length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {categorySkills.map((skill, idx) => {
                    const dotCount = skill.level ? LEVEL_DOTS[skill.level] : 0;
                    const rotationClass =
                      idx % 3 === 0 ? '-rotate-[0.6deg]' : idx % 3 === 1 ? 'rotate-[0.5deg]' : '';

                    return (
                      <div
                        key={skill.id}
                        className={`group flex items-center gap-3.5 rounded-2xl border-2 border-[#1E3B2F] bg-[#FBF8F1] p-3.5 shadow-[3px_3px_0px_#C8B48A] transition-transform duration-150 hover:-translate-y-0.5 ${rotationClass}`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E3B2F]/25 bg-[#F5F0E6] text-[#1E3B2F] group-hover:bg-[#C8B48A]/45 transition-colors">
                          <SkillIcon name={skill.icon} className="w-5 h-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-sm text-[#1E3B2F] truncate">
                            {skill.name}
                          </div>

                          {skill.level && (
                            <div className="mt-1 flex items-center justify-between gap-2">
                              <span className="text-xs text-[#4E593E] font-medium">
                                {skill.level}
                              </span>
                              <div
                                className="flex items-center gap-1"
                                aria-label={`Proficiency: ${skill.level}`}
                              >
                                {[1, 2, 3, 4].map((step) => (
                                  <span
                                    key={step}
                                    className={`h-1.5 w-1.5 rounded-full border border-[#1E3B2F] ${
                                      step <= dotCount ? 'bg-[#1E3B2F]' : 'bg-transparent'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
