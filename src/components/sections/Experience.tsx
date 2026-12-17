import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiTrendingUp, FiZap, FiCheckCircle, FiCpu } from 'react-icons/fi';
import { useInView } from '../../hooks/useAnimations';
import { experiences } from '../../constants/data';

const Experience: React.FC = () => {
  const [ref, isInView] = useInView(0.2);
  const [activeTab, setActiveTab] = useState<number>(experiences[0].id);

  // Key highlight metrics per experience
  const metricsMap: Record<number, { label: string; stat: string; bg: string }[]> = {
    1: [
      { label: 'Booking Efficiency', stat: '+40%', bg: 'bg-neo-lime' },
      { label: 'Backend Team', stat: '13 Devs', bg: 'bg-neo-cyan' },
      { label: 'Security Standard', stat: 'Enterprise', bg: 'bg-neo-yellow' },
    ],
    2: [
      { label: 'Course Allocation', stat: '-35% Time', bg: 'bg-neo-pink text-white' },
      { label: 'Patient Engagement', stat: '+22%', bg: 'bg-neo-yellow' },
      { label: 'ML Health Model', stat: '90% Accuracy', bg: 'bg-neo-cyan' },
    ],
  };

  const selectedExp = experiences.find((e) => e.id === activeTab) || experiences[0];

  return (
    <section
      id="experience"
      className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative overflow-hidden neo-grid-pattern"
      ref={ref as any}
    >
      {/* Background Floating Decorative 3D Spheres & Brackets */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40 dark:opacity-20">
        <div className="absolute top-10 left-5 text-8xl font-mono font-black text-black/10 dark:text-white/10 select-none animate-float">
          [EXP]
        </div>
        <div className="absolute bottom-10 right-5 text-9xl font-mono font-black text-black/10 dark:text-white/10 select-none animate-float-slow">
          &lt;/&gt;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-neo-yellow text-black px-4 py-1.5 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            <FiZap />
            <span>INTERNSHIPS & PRODUCTION ROLES</span>
          </div>
          <h2 className="section-title">WORK EXPERIENCE</h2>
          <p className="section-subtitle mx-auto">
            Hands-on software development roles delivering production backend systems.
          </p>
        </motion.div>

        {/* Company Selector Tabs Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {experiences.map((exp, idx) => {
            const isActive = activeTab === exp.id;
            const tabColors = ['bg-neo-cyan', 'bg-neo-yellow'];
            const tabBg = tabColors[idx % tabColors.length];

            return (
              <motion.button
                key={exp.id}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab(exp.id)}
                className={`px-6 py-4 border-[3px] border-black dark:border-white font-display font-black text-base uppercase tracking-tight flex items-center gap-3 transition-all cursor-pointer rounded-2xl ${
                  isActive
                    ? `${tabBg} text-black shadow-neo-lg dark:shadow-neo-dark-lg -translate-y-1`
                    : 'bg-white dark:bg-neo-dark-card text-black dark:text-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#FFF] hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className={`p-2 border-2 border-black rounded-lg ${isActive ? 'bg-black text-white' : 'bg-neo-pink text-white'}`}>
                  <FiBriefcase size={18} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-mono font-bold text-gray-700 dark:text-gray-300">
                    0{exp.id} // COMPANY
                  </div>
                  <div className="text-lg leading-none mt-0.5">{exp.company}</div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Floating Active Experience Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedExp.id}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            <div className="neo-card bg-white dark:bg-neo-dark-card border-[4px] shadow-neo-lg dark:shadow-neo-dark-lg relative overflow-hidden">
              
              {/* Card Window Control Header Bar */}
              <div className="bg-neo-yellow text-black border-b-[3px] border-black p-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-neo-pink border-2 border-black"></span>
                    <span className="w-3.5 h-3.5 rounded-full bg-neo-cyan border-2 border-black"></span>
                    <span className="w-3.5 h-3.5 rounded-full bg-neo-lime border-2 border-black"></span>
                  </div>
                  <span className="font-mono font-black text-sm uppercase tracking-wider bg-black text-white px-3 py-1 rounded-md">
                    {selectedExp.company}
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono font-bold text-xs">
                  <div className="flex items-center gap-1.5 bg-white text-black px-3 py-1 border-2 border-black rounded-md shadow-[2px_2px_0px_#000]">
                    <FiCalendar />
                    <span>{selectedExp.period}</span>
                  </div>
                  {selectedExp.badge && (
                    <span className="bg-neo-pink text-white px-3 py-1 border-2 border-black rounded-md shadow-[2px_2px_0px_#000]">
                      {selectedExp.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-10 space-y-8">
                
                {/* Role Title & Impact Pills */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b-[3px] border-black dark:border-white">
                  <div>
                    <span className="neo-badge mb-2 text-[10px]">PRODUCTION ROLE</span>
                    <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-black dark:text-white">
                      {selectedExp.title}
                    </h3>
                  </div>

                  {/* Top Stats Grid for this experience */}
                  <div className="flex flex-wrap gap-3">
                    {metricsMap[selectedExp.id]?.map((metric, mIdx) => (
                      <motion.div
                        key={mIdx}
                        whileHover={{ scale: 1.08, rotate: mIdx % 2 === 0 ? 3 : -3 }}
                        className={`p-3 rounded-xl border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] text-center min-w-[110px] ${metric.bg}`}
                      >
                        <div className="font-display font-black text-xl leading-none">
                          {metric.stat}
                        </div>
                        <div className="font-mono text-[10px] font-black uppercase mt-1 opacity-90">
                          {metric.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Achievements Showcase */}
                <div>
                  <h4 className="font-display font-black text-xl uppercase tracking-tight text-black dark:text-white mb-4 flex items-center gap-2">
                    <FiTrendingUp className="text-neo-pink dark:text-neo-yellow" />
                    <span>KEY CONTRIBUTIONS & IMPACT</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedExp.achievements.map((achievement, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="bg-neo-bg dark:bg-gray-800/80 p-5 border-[3px] border-black dark:border-white rounded-2xl shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#FFF] flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-8 h-8 rounded-lg bg-neo-yellow text-black border-2 border-black flex items-center justify-center font-mono font-black text-sm mb-3 shadow-[2px_2px_0px_#000]">
                            0{idx + 1}
                          </div>
                          <p className="font-sans font-bold text-sm text-gray-900 dark:text-gray-100 leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t-2 border-black/20 dark:border-white/20 flex items-center gap-1.5 text-xs font-mono font-black text-neo-pink dark:text-neo-cyan">
                          <FiCheckCircle /> VERIFIED IMPACT
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies Grid */}
                <div className="pt-4 border-t-[3px] border-black dark:border-white">
                  <h4 className="font-display font-black text-base uppercase tracking-tight text-black dark:text-white mb-3 flex items-center gap-2">
                    <FiCpu />
                    <span>TECHNOLOGIES & ARCHITECTURE</span>
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedExp.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.1, rotate: -2 }}
                        className="px-4 py-2 bg-neo-lime dark:bg-neo-purple text-black dark:text-white font-mono font-bold text-xs uppercase border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] rounded-xl cursor-default"
                      >
                        ⚡ {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Experience;
