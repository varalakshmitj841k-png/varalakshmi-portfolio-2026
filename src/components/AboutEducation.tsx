import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { PROFILE, EDUCATION_DETAILS } from '../data/portfolioData';

export default function AboutEducation() {
  return (
    <section className="py-20 sm:py-24 border-t border-violet-300/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* About Me */}
          <motion.div
            id="about"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 scroll-mt-24"
          >
            <p className="text-sm font-medium text-violet-300 mb-2">01. About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 mb-6">
              Engineering intelligent systems and accessible web software.
            </h2>
            <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-[65ch]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 scroll-mt-24"
          >
            <p className="text-sm font-medium text-violet-300 mb-2">02. Education</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 mb-6">
              Academic Foundation
            </h2>

            <div className="rounded-2xl bg-[#0D132B]/90 border border-violet-300/15 p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-violet-300" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-50">
                    {EDUCATION_DETAILS.degree}
                  </h3>
                  <p className="text-base font-medium text-violet-300 mt-0.5">
                    {EDUCATION_DETAILS.specialization}
                  </p>
                  <p className="text-sm text-slate-300 mt-1">{EDUCATION_DETAILS.institution}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-violet-300/12">
                <p className="text-xs font-medium text-slate-400 mb-3">Core Areas of Study</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                  {EDUCATION_DETAILS.focusAreas.map((area) => (
                    <li key={area} className="text-sm text-slate-200 leading-snug flex items-start gap-2">
                      <span aria-hidden="true" className="text-violet-400 mt-0.5">·</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
