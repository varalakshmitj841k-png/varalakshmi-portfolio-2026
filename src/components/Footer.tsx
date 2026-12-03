import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-violet-300/12 py-10 bg-[#050814]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-medium text-slate-200">{PROFILE.name}</p>
          <p className="text-xs text-slate-400 mt-1">
            {PROFILE.degree} · {PROFILE.university}
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <a href="#about" className="hover:text-slate-200 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-slate-200 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-slate-200 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-slate-200 transition-colors">
            Contact
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
