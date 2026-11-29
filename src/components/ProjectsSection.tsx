import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, Github, Pencil, RefreshCw, X } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { BoltDoodle, SketchUnderline, WashiTape } from './Doodles';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubProfileUrl: string;
  onAddProject: (project: Omit<ProjectItem, 'id'>) => void;
  onManageProjects: () => void;
}

interface GitHubRepoApi {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

function inferCategory(lang: string | null, name: string): ProjectCategory {
  const lower = `${name} ${lang || ''}`.toLowerCase();
  if (lower.includes('ui') || lower.includes('portfolio') || lower.includes('design')) {
    return 'UI/UX';
  }
  if (lower.includes('mobile') || lower.includes('flutter') || lower.includes('native')) {
    return 'Mobile App';
  }
  if (
    lower.includes('php') ||
    lower.includes('blade') ||
    lower.includes('laravel') ||
    lower.includes('html') ||
    lower.includes('typescript') ||
    lower.includes('javascript')
  ) {
    return 'Web Development';
  }
  return 'Other';
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  githubProfileUrl,
  onAddProject,
  onManageProjects,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncNote, setSyncNote] = useState('');

  const handleSyncGithub = async () => {
    const match = githubProfileUrl.match(/github\.com\/([^/?#]+)/i);
    const username = match?.[1] || 'fatiharfat04';
    setSyncing(true);
    setSyncNote('');
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
      );
      if (!res.ok) {
        throw new Error('GitHub request failed');
      }
      const repos = (await res.json()) as GitHubRepoApi[];
      const existingUrls = new Set(projects.map((p) => p.githubUrl.toLowerCase()));
      let addedCount = 0;

      for (const repo of repos) {
        if (repo.fork) continue;
        if (existingUrls.has(repo.html_url.toLowerCase())) continue;

        const category = inferCategory(repo.language, repo.name);
        onAddProject({
          title: repo.name.replace(/[-_]/g, ' '),
          shortDescription:
            repo.description ||
            `Public ${repo.language || 'software'} repository from @${username} on GitHub.`,
          fullDescription:
            repo.description ||
            `Synced directly from github.com/${username}/${repo.name}.`,
          highlights: [`Synced from GitHub repository ${username}/${repo.name}`],
          techStack: repo.language ? [repo.language] : ['GitHub'],
          category,
          thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
          year: repo.updated_at ? repo.updated_at.slice(0, 4) : '2026',
          githubUrl: repo.html_url,
          liveUrl: repo.homepage || repo.html_url,
        });
        addedCount += 1;
      }

      setSyncNote(
        addedCount > 0
          ? `Synced ${addedCount} new repo(s) from @${username}`
          : `All top repos from @${username} are already listed`,
      );
    } catch {
      setSyncNote('Unable to reach GitHub right now.');
    } finally {
      setSyncing(false);
    }
  };

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 04 · Selected Works
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3B2F]">
                Featured Projects
              </h2>
              <BoltDoodle className="w-5 h-7 shrink-0" />
            </div>
            <SketchUnderline className="w-44 h-3 mt-1" />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3B2F] hover:text-[#4E593E] underline decoration-[#C8B48A] decoration-2 underline-offset-4"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub @fatiharfat04</span>
            </a>

            <button
              type="button"
              onClick={handleSyncGithub}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{syncing ? 'Syncing...' : 'Sync GitHub'}</span>
            </button>

            <button
              type="button"
              onClick={onManageProjects}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E593E] hover:text-[#1E3B2F] transition-colors cursor-pointer"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
              <span>Add / Edit Projects</span>
            </button>
          </div>
        </div>

        {syncNote && (
          <p className="mb-4 text-xs font-semibold text-[#4E593E]">{syncNote}</p>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#1E3B2F] text-[#F5F0E6] border-[#1E3B2F]'
                    : 'bg-[#FBF8F1] text-[#1E3B2F] border-[#1E3B2F]/25 hover:border-[#1E3B2F]'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="sketch-card-soft p-10 text-center">
            <p className="font-display text-xl font-semibold text-[#1E3B2F]">
              No projects in “{activeCategory}” yet.
            </p>
            <p className="mt-2 text-sm text-[#4E593E]">
              Switch to another category or add a new project in the Customize Studio.
            </p>
            <button
              type="button"
              onClick={onManageProjects}
              className="sketch-btn-secondary mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Add Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="relative sketch-card sketch-card-hover flex flex-col p-5 sm:p-6"
              >
                {/* Decorative Washi Tape */}
                <WashiTape
                  tone={index % 2 === 0 ? 'peach' : 'olive'}
                  className={`absolute -top-3 ${
                    index % 2 === 0 ? 'left-8 -rotate-2' : 'right-8 rotate-2'
                  } z-10`}
                />

                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1E3B2F]/20 bg-[#F5F0E6] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3B2F]"
                >
                  <SafeImage
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={project.title}
                  />
                </button>

                {/* Clean Unboxed Metadata */}
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#4E593E] tabular-nums">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>

                {/* Title & Short Description */}
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#1E3B2F] leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#1E3B2F]/80 flex-1">
                  {project.shortDescription}
                </p>

                {/* Clean Unboxed Tech Stack */}
                <div className="mt-4 pt-3 border-t border-dashed border-[#1E3B2F]/20 text-xs font-medium text-[#4E593E]">
                  {project.techStack.join(' · ')}
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="sketch-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1E3B2F] hover:text-[#4E593E] underline decoration-[#C8B48A] decoration-2 underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1E3B2F] hover:text-[#4E593E] underline decoration-[#7F8C6A] decoration-2 underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E3B2F]/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="sketch-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E3B2F] bg-[#F5F0E6] text-[#1E3B2F] hover:bg-[#C8B48A]/45 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1E3B2F]/20 bg-[#F5F0E6] mb-5">
              <SafeImage
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
                fallbackLabel={selectedProject.title}
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#4E593E] tabular-nums">
              <span>{selectedProject.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.year}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1E3B2F]"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#1E3B2F]/85">
              {selectedProject.fullDescription || selectedProject.shortDescription}
            </p>

            {selectedProject.highlights.length > 0 && (
              <div className="mt-5 rounded-2xl border border-dashed border-[#1E3B2F]/25 bg-[#F5F0E6]/70 p-4">
                <h4 className="font-display text-sm font-semibold text-[#1E3B2F] mb-2">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5 text-sm text-[#1E3B2F]/85">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-hand text-lg font-bold text-[#4E593E] leading-5">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 text-sm font-medium text-[#4E593E]">
              <span className="font-semibold text-[#1E3B2F]">Tech Stack: </span>
              {selectedProject.techStack.join(' · ')}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#1E3B2F]/15">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
