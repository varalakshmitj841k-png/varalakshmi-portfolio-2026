import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'AI & ML', 'Web App'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-violet-300/10 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-violet-300 mb-2">04. Selected Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50">
              AI Systems &amp; Web Applications
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D132B] border border-violet-300/15 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const hasFailed = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group rounded-2xl bg-[#0D132B]/90 border border-violet-300/15 hover:border-violet-400/40 overflow-hidden flex flex-col transition-colors duration-200"
              >
                {/* 4:3 Project Visual */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0F24] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400"
                >
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br ${project.fallbackGradient}`}
                    >
                      <Layers className="w-8 h-8 text-violet-300 mb-2" />
                      <span className="font-display text-base font-medium text-slate-200">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D132B] via-transparent to-transparent opacity-60 pointer-events-none"
                  />
                </button>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata with Typographic Separators (Zero-Pill) */}
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                      <span className="font-mono tabular-nums text-violet-300">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-slate-50 group-hover:text-violet-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-violet-300/90 mt-1 mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-violet-300/12 flex flex-col gap-4">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-slate-100 bg-[#141C3D] hover:bg-violet-600 rounded-xl border border-violet-300/15 hover:border-violet-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
