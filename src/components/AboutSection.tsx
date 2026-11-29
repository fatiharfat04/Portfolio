import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Compass, GraduationCap, Pencil } from 'lucide-react';
import { AboutInfo } from '../types/portfolio';
import { FlowerDoodle, SketchUnderline, WashiTape } from './Doodles';

interface AboutSectionProps {
  about: AboutInfo;
  personName: string;
  onEdit: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about, onEdit }) => {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 02 · Personal Notes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3B2F] mt-1">
              About Me
            </h2>
            <SketchUnderline className="w-36 h-3 mt-1" />
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            <span>Edit About</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Note Fun Facts */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="sticky-note relative p-6 sm:p-7 rotate-[0.8deg]">
              <WashiTape tone="olive" className="absolute -top-3 left-8 -rotate-2 z-10" />
              <div className="pointer-events-none absolute -top-3 -right-3">
                <FlowerDoodle className="w-9 h-9" />
              </div>
              <h3 className="font-hand text-2xl font-bold text-[#1E3B2F] mb-3.5">
                Quick Fun Facts
              </h3>
              <ul className="space-y-3 text-sm sm:text-base text-[#1E3B2F]/90">
                {about.funFacts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-hand text-xl font-bold text-[#4E593E] leading-5 shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Journal Sheet: Personal Story, Education & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 sketch-card p-6 sm:p-8 space-y-7"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1E3B2F] leading-snug text-balance">
                {about.headline}
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1E3B2F]/85">
                {about.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <hr className="border-t border-dashed border-[#1E3B2F]/25" />

            {/* Education Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-[#1E3B2F] mb-2">
                  <GraduationCap className="w-5 h-5 text-[#4E593E]" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold">Education</h4>
                </div>
                <p className="font-semibold text-[#1E3B2F]">{about.university}</p>
                <p className="text-sm text-[#1E3B2F]/80 mt-0.5">{about.degree}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#4E593E] tabular-nums">
                  <span>{about.studyPeriod}</span>
                  <span aria-hidden="true">·</span>
                  <span>GPA {about.gpa}</span>
                </div>
              </div>

              {/* Focus & Interests */}
              <div>
                <div className="flex items-center gap-2 text-[#1E3B2F] mb-2">
                  <Compass className="w-5 h-5 text-[#4E593E]" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold">Tech Focus</h4>
                </div>
                <ul className="space-y-1.5 text-sm text-[#1E3B2F]/85">
                  {about.interests.map((interest, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-[#7F8C6A] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
