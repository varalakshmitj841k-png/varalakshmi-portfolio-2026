import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';

const CATEGORIES: SkillCategory[] = ['All', 'Languages', 'Web & UI', 'Data & Tools'];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-violet-300/10 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-violet-300 mb-2">03. Technical Skills</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50">
              Languages, Frameworks &amp; Tooling
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D132B] border border-violet-300/15 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Architectural Skill Grid (Zero Pill Enclosures) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.25, delay: idx * 0.025 }}
              className="group rounded-xl bg-[#0D132B]/85 hover:bg-[#131B3D] border border-violet-300/12 hover:border-violet-400/35 p-5 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-violet-300/80 mb-2">{skill.category}</p>
                <h3 className="font-display text-lg font-semibold text-slate-50 group-hover:text-violet-200 transition-colors">
                  {skill.name}
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mt-3">{skill.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
