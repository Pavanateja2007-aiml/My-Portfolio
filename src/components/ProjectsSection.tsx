import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/profileData';
import type { ProjectItem } from '../utils/portfolioLogic';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            End-to-end engineering builds, conversational AI systems, forecasting pipelines, statistical machine learning suites, and enterprise automation workflows.
          </p>
        </div>

        {/* Responsive Three-Column Desktop Grid of All Nine Projects (Zero Category Counters or Card Numbers) */}
        <div
          data-testid="projects-grid"
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] p-7 transition-colors duration-200 hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {project.status} · {project.timeline}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
                  {project.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.summary}
                </p>

                <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className="inline-flex min-h-[38px] items-center gap-1 text-sm font-bold text-zinc-950 dark:text-zinc-50 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-4 text-xs font-bold">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:underline whitespace-nowrap"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] p-7 shadow-2xl sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {selectedProject.status} · {selectedProject.timeline}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {selectedProject.summary}
            </p>

            <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
              <h4 className="text-base font-bold text-zinc-950 dark:text-zinc-100">
                Engineering Highlights &amp; Outcomes
              </h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selectedProject.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
              <h4 className="text-base font-bold text-zinc-950 dark:text-zinc-100">
                Technology Stack
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {selectedProject.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200 dark:border-zinc-800 pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1D4ED8] dark:bg-[#3B82F6] px-5 py-2 text-xs font-bold text-white hover:opacity-90 whitespace-nowrap"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 px-5 py-2 text-xs font-bold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
