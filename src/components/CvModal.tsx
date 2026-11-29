import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { PortfolioData } from '../types/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose, data }) => {
  if (!open) return null;

  const { personal, about, skills, projects, timeline, certificates, socials } = data;
  const experiences = timeline.filter((t) => t.type === 'experience');
  const educations = timeline.filter((t) => t.type === 'education');

  const handleDownloadHtml = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${personal.name} - CV</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #1E3B2F; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; }
  h2 { font-size: 16px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1.5px solid #1E3B2F; padding-bottom: 4px; margin-top: 24px; }
  .meta { color: #4E593E; font-size: 14px; margin-top: 4px; }
  .item { margin-top: 12px; }
  .item-head { display: flex; justify-content: space-between; font-weight: 600; }
  p { margin: 6px 0; font-size: 14px; }
</style>
</head>
<body>
  <h1>${personal.name}</h1>
  <div class="meta">${personal.heroSubtitle} · ${personal.location}</div>
  <div class="meta">${socials.email} · ${socials.github} · ${socials.linkedin}</div>

  <h2>Summary</h2>
  <p>${personal.heroDescription}</p>

  <h2>Education</h2>
  <div class="item">
    <div class="item-head"><span>${about.university} — ${about.degree}</span><span>${about.studyPeriod}</span></div>
    <p>GPA: ${about.gpa}</p>
  </div>
  ${educations
    .map(
      (ed) => `<div class="item"><div class="item-head"><span>${ed.roleOrMajor} · ${ed.organization}</span><span>${ed.period}</span></div><p>${ed.description}</p></div>`,
    )
    .join('')}

  <h2>Experience</h2>
  ${experiences
    .map(
      (ex) => `<div class="item"><div class="item-head"><span>${ex.roleOrMajor} · ${ex.organization}</span><span>${ex.period}</span></div><p>${ex.description}</p></div>`,
    )
    .join('')}

  <h2>Skills</h2>
  ${SKILL_CATEGORIES.map((cat) => {
    const list = skills.filter((s) => s.category === cat).map((s) => s.name);
    return list.length ? `<p><strong>${cat}:</strong> ${list.join(', ')}</p>` : '';
  }).join('')}

  <h2>Selected Projects</h2>
  ${projects
    .map(
      (p) => `<div class="item"><div class="item-head"><span>${p.title} (${p.category})</span><span>${p.year}</span></div><p>${p.shortDescription}</p><p><em>Tech:</em> ${p.techStack.join(', ')}</p></div>`,
    )
    .join('')}

  <h2>Certificates & Achievements</h2>
  ${certificates
    .map((c) => `<p><strong>${c.name}</strong> — ${c.issuer} (${c.date})</p>`)
    .join('')}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${personal.name.toLowerCase().replace(/\s+/g, '-')}-cv.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E3B2F]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="sketch-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E3B2F]/15 bg-[#F5F0E6] px-5 py-3.5">
          <h2 id="cv-modal-title" className="font-display text-lg font-bold text-[#1E3B2F]">
            Curriculum Vitae — {personal.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="sketch-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="sketch-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1E3B2F]/30 bg-[#FBF8F1] text-[#1E3B2F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div id="cv-printable-sheet" className="overflow-y-auto bg-[#FBF8F1] p-6 sm:p-10 space-y-6">
          <div className="border-b-2 border-[#1E3B2F] pb-4">
            <h3 className="font-display text-3xl font-bold text-[#1E3B2F]">{personal.name}</h3>
            <p className="text-base font-medium text-[#4E593E] mt-0.5">{personal.heroSubtitle}</p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#1E3B2F]/80">
              <span>{personal.location}</span>
              <span aria-hidden="true">·</span>
              <span>{socials.email}</span>
              <span aria-hidden="true">·</span>
              <span>{socials.github}</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4E593E] mb-1.5">
              Profile
            </h4>
            <p className="text-sm leading-relaxed text-[#1E3B2F]/85">{personal.heroDescription}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4E593E] mb-2">
              Education
            </h4>
            <div className="space-y-3">
              <div>
                <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[#1E3B2F]">
                  <span>
                    {about.university} — {about.degree}
                  </span>
                  <span className="tabular-nums font-medium text-[#4E593E]">{about.studyPeriod}</span>
                </div>
                <p className="text-xs text-[#4E593E] mt-0.5 tabular-nums">GPA: {about.gpa}</p>
              </div>
              {educations.map((ed) => (
                <div key={ed.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[#1E3B2F]">
                    <span>
                      {ed.roleOrMajor} · {ed.organization}
                    </span>
                    <span className="tabular-nums font-medium text-[#4E593E]">{ed.period}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#1E3B2F]/80 mt-0.5">{ed.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4E593E] mb-2">
              Experience
            </h4>
            <div className="space-y-3">
              {experiences.map((ex) => (
                <div key={ex.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[#1E3B2F]">
                    <span>
                      {ex.roleOrMajor} · {ex.organization}
                    </span>
                    <span className="tabular-nums font-medium text-[#4E593E]">{ex.period}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#1E3B2F]/80 mt-0.5">{ex.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4E593E] mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1 text-xs text-[#1E3B2F]/85">
              {SKILL_CATEGORIES.map((cat) => {
                const list = skills.filter((s) => s.category === cat).map((s) => s.name);
                if (list.length === 0) return null;
                return (
                  <p key={cat}>
                    <strong className="text-[#1E3B2F]">{cat}:</strong> {list.join(', ')}
                  </p>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4E593E] mb-2">
              Selected Projects
            </h4>
            <div className="space-y-2.5">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[#1E3B2F]">
                    <span>{p.title}</span>
                    <span className="tabular-nums text-xs font-medium text-[#4E593E]">
                      {p.category} · {p.year}
                    </span>
                  </div>
                  <p className="text-xs text-[#1E3B2F]/80 mt-0.5">{p.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
