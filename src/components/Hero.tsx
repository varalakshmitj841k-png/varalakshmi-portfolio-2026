import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu } from 'lucide-react';
import { PROFILE, HERO_SUMMARY_STRIP } from '../data/portfolioData';

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-violet-300 tracking-wide mb-4">
              {PROFILE.degree} · {PROFILE.university}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-50 leading-[1.08] mb-4">
              {PROFILE.name}
            </h1>

            <p className="font-display text-xl sm:text-2xl font-medium text-slate-300 mb-6">
              {PROFILE.role}
            </p>

            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl mb-9">
              {PROFILE.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-all duration-200 shadow-lg shadow-violet-950/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060916]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-medium text-slate-200 hover:text-white bg-[#101733] hover:bg-[#161F45] border border-violet-300/20 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-violet-300/15 bg-[#0D132B]">
              {!imageFailed ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Geometric glass neural network sculpture representing AI and machine learning engineering"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#16123B] via-[#13193A] to-[#080C1E] text-center">
                  <Cpu className="w-10 h-10 text-violet-300 mb-3" />
                  <p className="font-display text-lg font-medium text-slate-100">
                    {PROFILE.role}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">{PROFILE.university}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060916]/75 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Summary Strip Below Hero Split */}
        <div className="mt-14 pt-8 border-t border-violet-300/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {HERO_SUMMARY_STRIP.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="font-display text-base font-medium text-slate-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
