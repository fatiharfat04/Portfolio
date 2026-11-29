import React, { useEffect, useState } from 'react';
import {
  Check,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import {
  CertificateItem,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
  SkillLevel,
  TimelineItem,
  TimelineType,
} from '../types/portfolio';
import { SKILL_ICON_NAMES } from './SkillIcon';

export type AdminTab =
  | 'personal'
  | 'about'
  | 'skills'
  | 'projects'
  | 'timeline'
  | 'certificates'
  | 'backup';

interface AdminStudioModalProps {
  open: boolean;
  initialTab: AdminTab;
  onClose: () => void;
}

const INPUT_CLASS =
  'w-full rounded-xl border-2 border-[#1E3B2F]/25 bg-[#FBF8F1] px-3 py-2 text-sm text-[#1E3B2F] focus:border-[#1E3B2F] focus:outline-none';

const LABEL_CLASS = 'block text-xs font-semibold text-[#1E3B2F] mb-1';

function readImageAsDataUrl(
  file: File,
  onSuccess: (dataUrl: string) => void,
) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onSuccess(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export const AdminStudioModal: React.FC<AdminStudioModalProps> = ({
  open,
  initialTab,
  onClose,
}) => {
  const {
    data,
    updatePersonal,
    updateAbout,
    updateSocials,
    addSkill,
    updateSkill,
    deleteSkill,
    addProject,
    updateProject,
    deleteProject,
    addTimelineItem,
    updateTimelineItem,
    deleteTimelineItem,
    addCertificate,
    updateCertificate,
    deleteCertificate,
    importData,
    resetToDefaults,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [statusMsg, setStatusMsg] = useState<string>('');

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectDraft, setProjectDraft] = useState<Omit<ProjectItem, 'id'>>({
    title: '',
    shortDescription: '',
    fullDescription: '',
    highlights: [],
    techStack: [],
    category: 'Web Development',
    thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
    year: '2026',
    githubUrl: '',
    liveUrl: '',
  });
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');

  // Skill form state
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillDraft, setSkillDraft] = useState<Omit<SkillItem, 'id'>>({
    name: '',
    category: 'Frontend Development',
    icon: 'Code2',
    level: 'Proficient',
  });

  // Timeline form state
  const [editingTimelineId, setEditingTimelineId] = useState<string | null>(null);
  const [timelineDraft, setTimelineDraft] = useState<Omit<TimelineItem, 'id'>>({
    type: 'experience',
    roleOrMajor: '',
    organization: '',
    period: '',
    description: '',
  });

  // Certificate form state
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certDraft, setCertDraft] = useState<Omit<CertificateItem, 'id'>>({
    name: '',
    issuer: '',
    date: '',
    image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
    credentialUrl: '',
  });

  // Backup JSON import state
  const [importText, setImportText] = useState('');

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  if (!open) return null;

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 2400);
  };

  // --- Skill Handlers ---
  const handleSaveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillDraft.name.trim()) return;
    if (editingSkillId) {
      updateSkill(editingSkillId, skillDraft);
      flashStatus('Skill updated.');
    } else {
      addSkill(skillDraft);
      flashStatus('Skill added.');
    }
    setEditingSkillId(null);
    setSkillDraft({
      name: '',
      category: 'Frontend Development',
      icon: 'Code2',
      level: 'Proficient',
    });
  };

  const handleEditSkill = (skill: SkillItem) => {
    setEditingSkillId(skill.id);
    setSkillDraft({
      name: skill.name,
      category: skill.category,
      icon: skill.icon,
      level: skill.level,
    });
  };

  // --- Project Handlers ---
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDraft.title.trim() || !projectDraft.shortDescription.trim()) return;

    const payload: Omit<ProjectItem, 'id'> = {
      ...projectDraft,
      techStack: techInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsInput
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (editingProjectId) {
      updateProject(editingProjectId, payload);
      flashStatus('Project updated.');
    } else {
      addProject(payload);
      flashStatus('New project added!');
    }

    setEditingProjectId(null);
    setProjectDraft({
      title: '',
      shortDescription: '',
      fullDescription: '',
      highlights: [],
      techStack: [],
      category: 'Web Development',
      thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
      year: '2026',
      githubUrl: '',
      liveUrl: '',
    });
    setTechInput('');
    setHighlightsInput('');
  };

  const handleEditProject = (project: ProjectItem) => {
    setEditingProjectId(project.id);
    setProjectDraft({
      title: project.title,
      shortDescription: project.shortDescription,
      fullDescription: project.fullDescription,
      highlights: project.highlights,
      techStack: project.techStack,
      category: project.category,
      thumbnail: project.thumbnail,
      year: project.year,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
    });
    setTechInput(project.techStack.join(', '));
    setHighlightsInput(project.highlights.join('\n'));
  };

  // --- Timeline Handlers ---
  const handleSaveTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!timelineDraft.roleOrMajor.trim() || !timelineDraft.organization.trim()) return;
    if (editingTimelineId) {
      updateTimelineItem(editingTimelineId, timelineDraft);
      flashStatus('Timeline entry updated.');
    } else {
      addTimelineItem(timelineDraft);
      flashStatus('Timeline entry added.');
    }
    setEditingTimelineId(null);
    setTimelineDraft({
      type: 'experience',
      roleOrMajor: '',
      organization: '',
      period: '',
      description: '',
    });
  };

  const handleEditTimeline = (item: TimelineItem) => {
    setEditingTimelineId(item.id);
    setTimelineDraft({
      type: item.type,
      roleOrMajor: item.roleOrMajor,
      organization: item.organization,
      period: item.period,
      description: item.description,
    });
  };

  // --- Certificate Handlers ---
  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certDraft.name.trim() || !certDraft.issuer.trim()) return;
    if (editingCertId) {
      updateCertificate(editingCertId, certDraft);
      flashStatus('Certificate updated.');
    } else {
      addCertificate(certDraft);
      flashStatus('Certificate added.');
    }
    setEditingCertId(null);
    setCertDraft({
      name: '',
      issuer: '',
      date: '',
      image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
      credentialUrl: '',
    });
  };

  const handleEditCert = (cert: CertificateItem) => {
    setEditingCertId(cert.id);
    setCertDraft({
      name: cert.name,
      issuer: cert.issuer,
      date: cert.date,
      image: cert.image,
      credentialUrl: cert.credentialUrl || '',
    });
  };

  // --- Backup Export ---
  const handleExportJsonFile = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    flashStatus('Exported portfolio-data.json');
  };

  const TABS: { id: AdminTab; label: string }[] = [
    { id: 'personal', label: 'Hero & Socials' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: `Skills (${data.skills.length})` },
    { id: 'projects', label: `Projects (${data.projects.length})` },
    { id: 'timeline', label: `Timeline (${data.timeline.length})` },
    { id: 'certificates', label: `Certificates (${data.certificates.length})` },
    { id: 'backup', label: 'Backup / Reset' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-studio-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E3B2F]/60 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="sketch-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden bg-[#F5F0E6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E3B2F]/20 bg-[#EFE8D8] px-5 py-3.5">
          <div>
            <h2 id="admin-studio-title" className="font-display text-xl font-bold text-[#1E3B2F]">
              Customize Portfolio Studio
            </h2>
            <p className="text-xs text-[#4E593E]">
              All edits update the page immediately and save automatically in your browser.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {statusMsg && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#1E3B2F] px-3 py-1 text-xs font-semibold text-[#F5F0E6]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {statusMsg}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Customize Studio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E3B2F] bg-[#FBF8F1] text-[#1E3B2F] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-[#1E3B2F]/15 bg-[#FBF8F1] px-5 py-2.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#1E3B2F] text-[#F5F0E6]'
                  : 'text-[#1E3B2F]/75 hover:bg-[#F5F0E6]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* TAB 1: PERSONAL & HERO */}
          {activeTab === 'personal' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Display Name</label>
                  <input
                    type="text"
                    value={data.personal.name}
                    onChange={(e) => updatePersonal({ name: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Hero Headline</label>
                  <input
                    type="text"
                    value={data.personal.heroGreeting}
                    onChange={(e) => updatePersonal({ heroGreeting: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Hero Subtitle</label>
                  <input
                    type="text"
                    value={data.personal.heroSubtitle}
                    onChange={(e) => updatePersonal({ heroSubtitle: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Location</label>
                  <input
                    type="text"
                    value={data.personal.location}
                    onChange={(e) => updatePersonal({ location: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Availability Note</label>
                  <input
                    type="text"
                    value={data.personal.availability}
                    onChange={(e) => updatePersonal({ availability: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Sketchbook Margin Caption</label>
                  <input
                    type="text"
                    value={data.personal.heroSketchNote}
                    onChange={(e) => updatePersonal({ heroSketchNote: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>Hero Short Bio</label>
                <textarea
                  rows={3}
                  value={data.personal.heroDescription}
                  onChange={(e) => updatePersonal({ heroDescription: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className={LABEL_CLASS}>Hero Illustration URL</label>
                  <input
                    type="text"
                    value={data.personal.heroImage}
                    onChange={(e) => updatePersonal({ heroImage: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="sketch-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Custom Hero Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          readImageAsDataUrl(file, (url) => {
                            updatePersonal({ heroImage: url });
                            flashStatus('Hero image updated.');
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <hr className="border-t border-dashed border-[#1E3B2F]/20" />

              <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                Contact &amp; Social Links
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Email</label>
                  <input
                    type="email"
                    value={data.socials.email}
                    onChange={(e) => updateSocials({ email: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>GitHub URL</label>
                  <input
                    type="url"
                    value={data.socials.github}
                    onChange={(e) => updateSocials({ github: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>LinkedIn URL</label>
                  <input
                    type="url"
                    value={data.socials.linkedin}
                    onChange={(e) => updateSocials({ linkedin: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Instagram URL</label>
                  <input
                    type="url"
                    value={data.socials.instagram}
                    onChange={(e) => updateSocials({ instagram: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>Footer Handwritten Note</label>
                <input
                  type="text"
                  value={data.personal.footerNote}
                  onChange={(e) => updatePersonal({ footerNote: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}

          {/* TAB 2: ABOUT */}
          {activeTab === 'about' && (
            <div className="space-y-5">
              <div>
                <label className={LABEL_CLASS}>About Headline</label>
                <input
                  type="text"
                  value={data.about.headline}
                  onChange={(e) => updateAbout({ headline: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className={LABEL_CLASS}>Bio Paragraphs (separate paragraphs with blank line)</label>
                <textarea
                  rows={5}
                  value={data.about.bio.join('\n\n')}
                  onChange={(e) =>
                    updateAbout({
                      bio: e.target.value
                        .split(/\n\n+/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>University / Institution</label>
                  <input
                    type="text"
                    value={data.about.university}
                    onChange={(e) => updateAbout({ university: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Degree / Major</label>
                  <input
                    type="text"
                    value={data.about.degree}
                    onChange={(e) => updateAbout({ degree: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Study Period</label>
                  <input
                    type="text"
                    value={data.about.studyPeriod}
                    onChange={(e) => updateAbout({ studyPeriod: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>GPA</label>
                  <input
                    type="text"
                    value={data.about.gpa}
                    onChange={(e) => updateAbout({ gpa: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Tech Interests (one per line)</label>
                  <textarea
                    rows={4}
                    value={data.about.interests.join('\n')}
                    onChange={(e) =>
                      updateAbout({
                        interests: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Fun Facts (one per line)</label>
                  <textarea
                    rows={4}
                    value={data.about.funFacts.join('\n')}
                    onChange={(e) =>
                      updateAbout({
                        funFacts: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className={LABEL_CLASS}>Profile Image URL</label>
                  <input
                    type="text"
                    value={data.about.profileImage}
                    onChange={(e) => updateAbout({ profileImage: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="sketch-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Profile Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          readImageAsDataUrl(file, (url) => {
                            updateAbout({ profileImage: url });
                            flashStatus('Profile photo updated.');
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS CRUD */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveSkill}
                className="sketch-card-soft p-4 space-y-4 bg-[#FBF8F1]"
              >
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  {editingSkillId ? 'Edit Skill' : 'Add New Skill'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Skill Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Go / Rust"
                      value={skillDraft.name}
                      onChange={(e) =>
                        setSkillDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Category</label>
                    <select
                      value={skillDraft.category}
                      onChange={(e) =>
                        setSkillDraft((prev) => ({
                          ...prev,
                          category: e.target.value as SkillCategory,
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      {SKILL_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Icon</label>
                    <select
                      value={skillDraft.icon}
                      onChange={(e) =>
                        setSkillDraft((prev) => ({ ...prev, icon: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    >
                      {SKILL_ICON_NAMES.map((iconName) => (
                        <option key={iconName} value={iconName}>
                          {iconName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Level</label>
                    <select
                      value={skillDraft.level || ''}
                      onChange={(e) =>
                        setSkillDraft((prev) => ({
                          ...prev,
                          level: (e.target.value || undefined) as SkillLevel | undefined,
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="">None (Hidden)</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Proficient">Proficient</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="sketch-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{editingSkillId ? 'Save Changes' : 'Add Skill'}</span>
                  </button>
                  {editingSkillId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSkillId(null);
                        setSkillDraft({
                          name: '',
                          category: 'Frontend Development',
                          icon: 'Code2',
                          level: 'Proficient',
                        });
                      }}
                      className="sketch-btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-2">
                {data.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1E3B2F]/20 bg-[#FBF8F1] px-4 py-2.5"
                  >
                    <div className="text-sm">
                      <span className="font-semibold text-[#1E3B2F]">{skill.name}</span>
                      <span className="mx-2 text-[#7F8C6A]">·</span>
                      <span className="text-xs text-[#4E593E]">{skill.category}</span>
                      {skill.level && (
                        <>
                          <span className="mx-2 text-[#7F8C6A]">·</span>
                          <span className="text-xs text-[#4E593E]">{skill.level}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditSkill(skill)}
                        aria-label={`Edit ${skill.name}`}
                        className="rounded-lg border border-[#1E3B2F]/25 p-1.5 text-[#1E3B2F] hover:bg-[#F5F0E6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteSkill(skill.id);
                          flashStatus('Skill removed.');
                        }}
                        aria-label={`Delete ${skill.name}`}
                        className="rounded-lg border border-red-900/25 p-1.5 text-red-800 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveProject}
                className="sketch-card-soft p-4 sm:p-5 space-y-4 bg-[#FBF8F1]"
              >
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  {editingProjectId ? 'Edit Project' : 'Add New Project'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-1">
                    <label className={LABEL_CLASS}>Project Title</label>
                    <input
                      type="text"
                      required
                      value={projectDraft.title}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="e.g. Campus Map Explorer"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Category</label>
                    <select
                      value={projectDraft.category}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          category: e.target.value as ProjectCategory,
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="UI/UX">UI/UX</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Year</label>
                    <input
                      type="text"
                      value={projectDraft.year}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, year: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Short Description (Card Summary)</label>
                  <textarea
                    rows={2}
                    required
                    value={projectDraft.shortDescription}
                    onChange={(e) =>
                      setProjectDraft((prev) => ({ ...prev, shortDescription: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Full Description (Detail Modal)</label>
                  <textarea
                    rows={3}
                    value={projectDraft.fullDescription}
                    onChange={(e) =>
                      setProjectDraft((prev) => ({ ...prev, fullDescription: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      placeholder="React, TypeScript, Tailwind CSS"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Highlights (one per line)</label>
                    <textarea
                      rows={2}
                      placeholder="Built real-time sync&#10;Adopted by 100+ students"
                      value={highlightsInput}
                      onChange={(e) => setHighlightsInput(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>GitHub Repository URL</label>
                    <input
                      type="url"
                      value={projectDraft.githubUrl}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, githubUrl: e.target.value }))
                      }
                      placeholder="https://github.com/..."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Live Demo URL</label>
                    <input
                      type="url"
                      value={projectDraft.liveUrl}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, liveUrl: e.target.value }))
                      }
                      placeholder="https://..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                  <div>
                    <label className={LABEL_CLASS}>Thumbnail URL</label>
                    <input
                      type="text"
                      value={projectDraft.thumbnail}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, thumbnail: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="sketch-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Thumbnail Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readImageAsDataUrl(file, (url) => {
                              setProjectDraft((prev) => ({ ...prev, thumbnail: url }));
                              flashStatus('Thumbnail ready.');
                            });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="sketch-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{editingProjectId ? 'Save Project Changes' : 'Add Project'}</span>
                  </button>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(null);
                        setTechInput('');
                        setHighlightsInput('');
                        setProjectDraft({
                          title: '',
                          shortDescription: '',
                          fullDescription: '',
                          highlights: [],
                          techStack: [],
                          category: 'Web Development',
                          thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
                          year: '2026',
                          githubUrl: '',
                          liveUrl: '',
                        });
                      }}
                      className="sketch-btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-2.5">
                {data.projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E3B2F]/20 bg-[#FBF8F1] px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm text-[#1E3B2F] truncate">
                        {project.title}
                      </div>
                      <div className="text-xs text-[#4E593E]">
                        {project.category} · {project.year}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditProject(project)}
                        aria-label={`Edit ${project.title}`}
                        className="rounded-lg border border-[#1E3B2F]/25 p-1.5 text-[#1E3B2F] hover:bg-[#F5F0E6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteProject(project.id);
                          flashStatus('Project deleted.');
                        }}
                        aria-label={`Delete ${project.title}`}
                        className="rounded-lg border border-red-900/25 p-1.5 text-red-800 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: TIMELINE CRUD */}
          {activeTab === 'timeline' && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveTimeline}
                className="sketch-card-soft p-4 space-y-4 bg-[#FBF8F1]"
              >
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  {editingTimelineId ? 'Edit Timeline Entry' : 'Add Experience or Education'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Type</label>
                    <select
                      value={timelineDraft.type}
                      onChange={(e) =>
                        setTimelineDraft((prev) => ({
                          ...prev,
                          type: e.target.value as TimelineType,
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="experience">Experience</option>
                      <option value="education">Education</option>
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Period</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jun 2025 – Present"
                      value={timelineDraft.period}
                      onChange={(e) =>
                        setTimelineDraft((prev) => ({ ...prev, period: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Role or Major</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Software Engineer Intern"
                      value={timelineDraft.roleOrMajor}
                      onChange={(e) =>
                        setTimelineDraft((prev) => ({ ...prev, roleOrMajor: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Company or Institution</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tech Studio"
                      value={timelineDraft.organization}
                      onChange={(e) =>
                        setTimelineDraft((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL_CLASS}>Description</label>
                  <textarea
                    rows={3}
                    required
                    value={timelineDraft.description}
                    onChange={(e) =>
                      setTimelineDraft((prev) => ({ ...prev, description: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="sketch-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{editingTimelineId ? 'Save Changes' : 'Add Entry'}</span>
                  </button>
                  {editingTimelineId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTimelineId(null);
                        setTimelineDraft({
                          type: 'experience',
                          roleOrMajor: '',
                          organization: '',
                          period: '',
                          description: '',
                        });
                      }}
                      className="sketch-btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-2">
                {data.timeline.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E3B2F]/20 bg-[#FBF8F1] px-4 py-3"
                  >
                    <div>
                      <div className="font-semibold text-sm text-[#1E3B2F]">
                        {item.roleOrMajor} · {item.organization}
                      </div>
                      <div className="text-xs text-[#4E593E]">
                        {item.type} · {item.period}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditTimeline(item)}
                        aria-label={`Edit ${item.roleOrMajor}`}
                        className="rounded-lg border border-[#1E3B2F]/25 p-1.5 text-[#1E3B2F] hover:bg-[#F5F0E6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteTimelineItem(item.id);
                          flashStatus('Timeline entry deleted.');
                        }}
                        aria-label={`Delete ${item.roleOrMajor}`}
                        className="rounded-lg border border-red-900/25 p-1.5 text-red-800 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: CERTIFICATES CRUD */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveCert}
                className="sketch-card-soft p-4 space-y-4 bg-[#FBF8F1]"
              >
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  {editingCertId ? 'Edit Certificate' : 'Add Certificate or Achievement'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Certificate / Award Name</label>
                    <input
                      type="text"
                      required
                      value={certDraft.name}
                      onChange={(e) =>
                        setCertDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Issuer</label>
                    <input
                      type="text"
                      required
                      value={certDraft.issuer}
                      onChange={(e) =>
                        setCertDraft((prev) => ({ ...prev, issuer: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Date</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. March 2026"
                      value={certDraft.date}
                      onChange={(e) =>
                        setCertDraft((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className={LABEL_CLASS}>Credential URL (optional)</label>
                    <input
                      type="url"
                      value={certDraft.credentialUrl || ''}
                      onChange={(e) =>
                        setCertDraft((prev) => ({ ...prev, credentialUrl: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Certificate Image URL</label>
                    <input
                      type="text"
                      value={certDraft.image}
                      onChange={(e) =>
                        setCertDraft((prev) => ({ ...prev, image: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="sketch-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readImageAsDataUrl(file, (url) => {
                              setCertDraft((prev) => ({ ...prev, image: url }));
                              flashStatus('Certificate image loaded.');
                            });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="sketch-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{editingCertId ? 'Save Changes' : 'Add Certificate'}</span>
                  </button>
                  {editingCertId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCertId(null);
                        setCertDraft({
                          name: '',
                          issuer: '',
                          date: '',
                          image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
                          credentialUrl: '',
                        });
                      }}
                      className="sketch-btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-2">
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E3B2F]/20 bg-[#FBF8F1] px-4 py-3"
                  >
                    <div>
                      <div className="font-semibold text-sm text-[#1E3B2F]">{cert.name}</div>
                      <div className="text-xs text-[#4E593E]">
                        {cert.issuer} · {cert.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditCert(cert)}
                        aria-label={`Edit ${cert.name}`}
                        className="rounded-lg border border-[#1E3B2F]/25 p-1.5 text-[#1E3B2F] hover:bg-[#F5F0E6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteCertificate(cert.id);
                          flashStatus('Certificate deleted.');
                        }}
                        aria-label={`Delete ${cert.name}`}
                        className="rounded-lg border border-red-900/25 p-1.5 text-red-800 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: BACKUP / IMPORT / RESET */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="sketch-card-soft p-5 bg-[#FBF8F1] space-y-3">
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  Export Portfolio Data
                </h3>
                <p className="text-sm text-[#1E3B2F]/80">
                  Download your customized portfolio data as JSON to back it up or paste into
                  <code className="mx-1 rounded bg-[#EFE8D8] px-1.5 py-0.5 text-xs">
                    src/data/portfolioData.ts
                  </code>
                  .
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJsonFile}
                    className="sketch-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download portfolio-data.json</span>
                  </button>
                </div>
              </div>

              <div className="sketch-card-soft p-5 bg-[#FBF8F1] space-y-3">
                <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                  Import JSON Configuration
                </h3>
                <textarea
                  rows={5}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Paste exported JSON here..."
                  className={INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = importData(importText);
                    if (res.ok) {
                      setImportText('');
                      flashStatus('Imported portfolio JSON!');
                    } else {
                      flashStatus(res.error || 'Import failed.');
                    }
                  }}
                  className="sketch-btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Apply JSON
                </button>
              </div>

              <div className="sketch-card-soft p-5 bg-[#FBF8F1] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#1E3B2F]">
                    Reset to Original Sketchbook Defaults
                  </h3>
                  <p className="text-xs text-[#4E593E] mt-0.5">
                    Clears browser edits and restores the starter Informatics portfolio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetToDefaults();
                    flashStatus('Restored defaults.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-red-900/40 bg-red-50 px-4 py-2 text-xs font-semibold text-red-900 hover:bg-red-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Everything</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
