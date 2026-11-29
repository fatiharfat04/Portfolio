import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Mail, SlidersHorizontal } from 'lucide-react';
import { PersonalInfo } from '../types/portfolio';
import { BoltDoodle, CloudDoodle, SketchUnderline, StarDoodle } from './Doodles';

interface HeroSectionProps {
  personal: PersonalInfo;
  onOpenAdmin: (tab?: 'personal' | 'about' | 'skills' | 'projects' | 'timeline' | 'certificates' | 'backup') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ personal, onOpenAdmin }) => {
  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20">
      {/* Subtle floating sketchbook doodles */}
      <div className="pointer-events-none absolute top-10 right-12 hidden lg:block animate-float-slow">
        <CloudDoodle className="w-20 h-12 opacity-80" />
      </div>
      <div className="pointer-events-none absolute top-32 right-28 hidden lg:block animate-float-gentle">
        <StarDoodle className="w-8 h-8 opacity-85" />
      </div>
      <div className="pointer-events-none absolute bottom-28 right-16 hidden xl:block animate-float-slow">
        <BoltDoodle className="w-7 h-9 opacity-80" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 01 · Developer Sketchbook
            </span>
            <span aria-hidden="true" className="text-[#7F8C6A]">
              /
            </span>
            <span className="text-sm font-medium text-[#1E3B2F]/75">
              {personal.location}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight text-[#1E3B2F] text-balance">
            {personal.heroGreeting}
          </h1>

          <div className="mt-3 mb-5 inline-block">
            <p className="font-display text-xl sm:text-2xl font-medium text-[#4E593E]">
              {personal.heroSubtitle}
            </p>
            <SketchUnderline className="w-48 sm:w-72 h-3 mt-1" />
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#1E3B2F]/85">
            {personal.heroDescription}
          </p>

          <p className="mt-4 font-hand text-xl text-[#4E593E]">
            {personal.availability}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="sketch-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3B2F]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="sketch-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3B2F]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Get In Touch</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenAdmin('personal')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#4E593E] underline decoration-[#C8B48A] decoration-2 underline-offset-4 hover:text-[#1E3B2F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Customize Notebook</span>
            </button>
          </div>
        </motion.div>

        {/* Full-Width Sketchbook Highlight Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y-2 border-dashed border-[#1E3B2F]/25 py-5">
          {personal.stats.map((stat) => (
            <div key={stat.id} className="px-2 py-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#1E3B2F] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs sm:text-sm font-medium text-[#4E593E]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
