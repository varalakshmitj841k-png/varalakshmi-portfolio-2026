import { motion } from 'motion/react';
import { Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenPreview: () => void;
}

export default function ResumeSection({ onOpenPreview }: ResumeSectionProps) {
  return (
    <section id="resume" className="py-20 sm:py-24 border-t border-violet-300/10 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-gradient-to-br from-[#13193A] via-[#0F1532] to-[#171236] border border-violet-300/20 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-300 mb-2">05. Resume</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 mb-4">
              Curriculum Vitae &amp; Overview
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Download a concise summary of my academic background in Artificial Intelligence and
              Machine Learning at REVA University, technical stack, and core software projects.
            </p>
            <p className="text-xs text-slate-400 mt-3">
              Placeholder PDF connected at{' '}
              <span className="font-mono text-violet-300">{PROFILE.resumePath}</span> — ready to
              swap with an updated PDF file anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={PROFILE.resumePath}
              download="Varalakshmi_TJ_Resume.pdf"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors shadow-lg shadow-violet-950/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1532]"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenPreview}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-slate-200 hover:text-white bg-[#0A0F24]/80 hover:bg-[#161F45] border border-violet-300/20 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <FileText className="w-4 h-4" />
              <span>Preview Sheet</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
