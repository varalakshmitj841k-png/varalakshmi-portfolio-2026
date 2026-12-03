import { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { PROFILE, EDUCATION_DETAILS, SKILLS, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03050D]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D132B] border border-violet-300/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0D132B]/95 backdrop-blur-md border-b border-violet-300/15">
          <h3 id="resume-modal-title" className="font-display text-lg font-semibold text-slate-50">
            Resume Summary — {PROFILE.name}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white bg-[#141C3D] hover:bg-[#1B2550] border border-violet-300/15 rounded-lg transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <a
              href={PROFILE.resumePath}
              download="Varalakshmi_TJ_Resume.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Document Body */}
        <div className="p-6 sm:p-10 space-y-8 text-slate-200">
          <div className="pb-6 border-b border-violet-300/15">
            <h4 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
              {PROFILE.name}
            </h4>
            <p className="text-sm sm:text-base text-violet-300 font-medium mt-1">
              {PROFILE.degree} · {PROFILE.university}
            </p>
            <p className="text-sm text-slate-400 mt-2">
              {PROFILE.email}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-violet-300 mb-2">Profile</h5>
            <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.aboutParagraphs[0]}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-violet-300 mb-2">Education</h5>
            <p className="font-display text-base font-medium text-slate-100">
              {EDUCATION_DETAILS.degree} in {EDUCATION_DETAILS.specialization}
            </p>
            <p className="text-sm text-slate-400 mt-0.5">{EDUCATION_DETAILS.institution}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-violet-300 mb-2">Technical Skills</h5>
            <p className="text-sm text-slate-200 leading-relaxed">
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-violet-300 mb-3">Projects</h5>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id} className="pb-4 border-b border-violet-300/10 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-medium text-slate-100">
                      {project.title} — {project.subtitle}
                    </p>
                    <span className="text-xs text-slate-400">{project.category}</span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">{project.summary}</p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    Stack: {project.stack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
