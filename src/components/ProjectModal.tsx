import { useEffect, useState } from 'react';
import { X, Layers } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03050D]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D132B] border border-violet-300/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#060916]/85 hover:bg-violet-600 text-slate-200 hover:text-white border border-violet-300/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#0A0F24] border-b border-violet-300/12">
          {!imageFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br ${project.fallbackGradient}`}
            >
              <Layers className="w-10 h-10 text-violet-300 mb-2" />
              <p className="font-display text-lg font-medium text-slate-100">{project.title}</p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
              <span className="font-mono tabular-nums text-violet-300">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-50"
            >
              {project.title}
            </h3>
            <p className="text-base font-medium text-violet-300 mt-1">{project.subtitle}</p>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="pt-5 border-t border-violet-300/12">
            <h4 className="text-xs font-medium text-slate-400 mb-3">System Architecture &amp; Scope</h4>
            <ul className="space-y-2.5">
              {project.approach.map((point) => (
                <li key={point} className="text-sm text-slate-200 leading-relaxed flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-violet-400 mt-0.5">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-violet-300/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-400 mb-1">Technologies</p>
              <p className="text-sm text-slate-200">{project.stack.join(' · ')}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
