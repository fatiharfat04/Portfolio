import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, Pencil, X } from 'lucide-react';
import { CertificateItem } from '../types/portfolio';
import { SketchUnderline, WashiTape } from './Doodles';
import { SafeImage } from './SafeImage';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  onManageCertificates: () => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  certificates,
  onManageCertificates,
}) => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 06 · Milestones
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3B2F]">
                Certificates &amp; Achievements
              </h2>
              <Award className="w-7 h-7 text-[#4E593E] shrink-0" aria-hidden="true" />
            </div>
            <SketchUnderline className="w-56 h-3 mt-1" />
          </div>

          <button
            type="button"
            onClick={onManageCertificates}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            <span>Manage Certificates</span>
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {certificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="relative sketch-card sketch-card-hover flex flex-col p-4 sm:p-5"
            >
              <WashiTape
                tone={idx % 2 === 0 ? 'olive' : 'peach'}
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 rotate-1"
              />

              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                aria-label={`Inspect ${cert.name} certificate`}
                className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1E3B2F]/20 bg-[#F5F0E6] cursor-pointer"
              >
                <SafeImage
                  src={cert.image}
                  alt={`${cert.name} certificate`}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  fallbackLabel={cert.name}
                />
              </button>

              <div className="mt-4 flex-1">
                <p className="text-xs font-semibold text-[#4E593E] tabular-nums">
                  {cert.issuer} · {cert.date}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#1E3B2F] leading-snug">
                  {cert.name}
                </h3>
              </div>

              {cert.credentialUrl && (
                <div className="mt-4 pt-3 border-t border-dashed border-[#1E3B2F]/20">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E3B2F] hover:text-[#4E593E] underline decoration-[#C8B48A] decoration-2 underline-offset-4"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E3B2F]/55 p-4 backdrop-blur-xs"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="sketch-card relative w-full max-w-xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E3B2F] bg-[#F5F0E6] text-[#1E3B2F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1E3B2F]/20 bg-[#F5F0E6]">
              <SafeImage
                src={previewCert.image}
                alt={previewCert.name}
                className="h-full w-full object-cover"
                fallbackLabel={previewCert.name}
              />
            </div>

            <p className="mt-4 text-xs font-semibold text-[#4E593E] tabular-nums">
              {previewCert.issuer} · {previewCert.date}
            </p>
            <h3
              id="cert-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#1E3B2F]"
            >
              {previewCert.name}
            </h3>

            {previewCert.credentialUrl && (
              <a
                href={previewCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-btn-primary mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold"
              >
                <span>Open Credential Link</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
