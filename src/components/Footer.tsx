import React from 'react';
import { Github, Instagram, Linkedin, Mail, SlidersHorizontal } from 'lucide-react';
import { SocialLinks } from '../types/portfolio';

interface FooterProps {
  name: string;
  footerNote: string;
  socials: SocialLinks;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  name,
  footerNote,
  socials,
  onOpenAdmin,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-dashed border-[#1E3B2F]/25 bg-[#EFE8D8]/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-6 px-4 sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold text-[#1E3B2F]">{name}</div>
          <p className="font-hand text-2xl text-[#4E593E] mt-0.5">{footerNote}</p>
          <p className="mt-1 text-xs text-[#1E3B2F]/70 tabular-nums">
            © {year} {name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3B2F]/25 bg-[#FBF8F1] text-[#1E3B2F] hover:bg-[#C8B48A]/45 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3B2F]/25 bg-[#FBF8F1] text-[#1E3B2F] hover:bg-[#C8B48A]/45 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3B2F]/25 bg-[#FBF8F1] text-[#1E3B2F] hover:bg-[#C8B48A]/45 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3B2F]/25 bg-[#FBF8F1] text-[#1E3B2F] hover:bg-[#C8B48A]/45 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1E3B2F] bg-[#FBF8F1] px-3.5 py-2 text-xs font-semibold text-[#1E3B2F] hover:bg-[#C8B48A]/45 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customize Content</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
