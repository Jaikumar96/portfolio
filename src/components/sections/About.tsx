import { motion } from 'framer-motion';
import { useInView, useCounter } from '../../hooks/useAnimations';
import { aboutData } from '../../constants/data';
import { FiUser, FiCode, FiCheck } from 'react-icons/fi';
import Marquee from '../common/Marquee';

const About = () => {
  const [ref, isInView] = useInView(0.3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const popColors = [
    { bg: 'bg-neo-yellow', text: 'text-black' },
    { bg: 'bg-neo-cyan', text: 'text-black' },
    { bg: 'bg-neo-pink', text: 'text-white' },
    { bg: 'bg-neo-lime', text: 'text-black' },
  ];

  const coreFocusAreas = [
    'Enterprise Healthcare Systems',
    'Spring Boot & REST API Architecture',
    'MySQL & PostgreSQL Optimization',
    'AI & Machine Learning Integrations',
    'Secure Role-Based Access Control',
    'LeetCode Algorithmic Problem Solving',
  ];

  return (
    <>
      <Marquee
        items={['BACKEND ARCHITECTURE', 'HEALTHCARE SOLUTIONS', 'JAVA 17', 'SPRING BOOT', 'LEETCODE 50+', 'REST APIS', 'SQL OPTIMIZATION']}
        bgClass="bg-neo-pink text-white"
      />

      <section id="about" className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative overflow-hidden" ref={ref as any}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={containerVariants}
            className="space-y-12"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
              <div className="inline-block bg-neo-cyan text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
                PROFILE & PHILOSOPHY
              </div>
              <h2 className="section-title">ABOUT ME</h2>
              <p className="section-subtitle mx-auto">
                Specialized backend engineer crafting robust, performant software solutions.
              </p>
            </motion.div>

            {/* Description & DNA Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Bio Card */}
              <motion.div variants={itemVariants} className="lg:col-span-7 neo-card p-8 bg-white dark:bg-neo-dark-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 border-b-[3px] border-black dark:border-white pb-4 mb-6">
                    <div className="p-3 bg-neo-yellow text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_#000]">
                      <FiUser size={24} />
                    </div>
                    <div>
                      <h3 className="font-display font-black text-2xl uppercase tracking-tight text-black dark:text-white">
                        THE BACKEND ARCHITECT
                      </h3>
                      <span className="font-mono text-xs font-bold text-gray-700 dark:text-gray-300">JAVA | SPRING BOOT | HEALTHCARE TECH</span>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-gray-800 dark:text-gray-200 font-sans leading-relaxed">
                    {aboutData.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t-2 border-black dark:border-white flex flex-wrap gap-2">
                  {['JAVA', 'SPRING BOOT', 'MYSQL', 'POSTGRESQL', 'REST APIS', 'HEALTHCARE TECH', 'AI REPORTING'].map((tag) => (
                    <span key={tag} className="neo-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Core Capabilities Card */}
              <motion.div variants={itemVariants} className="lg:col-span-5 neo-card p-8 bg-neo-yellow dark:bg-neo-dark-card text-black dark:text-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 border-b-[3px] border-black dark:border-white pb-4 mb-6">
                    <div className="p-3 bg-black text-neo-yellow border-2 border-black rounded-xl shadow-[3px_3px_0px_#000]">
                      <FiCode size={24} />
                    </div>
                    <h3 className="font-display font-black text-2xl uppercase tracking-tight">
                      CORE FOCUS AREAS
                    </h3>
                  </div>

                  <ul className="space-y-3 font-sans font-bold text-sm sm:text-base">
                    {coreFocusAreas.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 bg-white dark:bg-neo-bg/10 text-black dark:text-white p-2.5 rounded-lg border-2 border-black dark:border-white shadow-[2px_2px_0px_#000]">
                        <span className="bg-neo-lime text-black p-1 border border-black rounded font-black text-xs">
                          <FiCheck size={14} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t-[3px] border-black dark:border-white text-xs font-mono font-bold flex justify-between">
                  <span>LOCATION: CHENNAI, INDIA</span>
                  <span>STATUS: ACTIVE</span>
                </div>
              </motion.div>

            </div>

            {/* Highlights Count Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {aboutData.highlights.map((highlight, index) => (
                <HighlightCard
                  key={index}
                  label={highlight.label}
                  value={highlight.value}
                  isInView={isInView}
                  popColor={popColors[index % popColors.length]}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

interface HighlightCardProps {
  label: string;
  value: number;
  isInView: boolean;
  popColor: { bg: string; text: string };
}

const HighlightCard = ({ label, value, isInView, popColor }: HighlightCardProps) => {
  const count = useCounter(value, 2000, isInView);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6, rotate: 1 }}
      className={`neo-card p-6 text-center ${popColor.bg} ${popColor.text}`}
    >
      <div className="font-display font-black text-4xl sm:text-5xl tracking-tight mb-2">
        {count}
        {label.includes('CGPA') ? '' : '+'}
      </div>
      <div className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
};

export default About;
