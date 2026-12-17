import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiAward, FiBookOpen } from 'react-icons/fi';
import { useInView } from '../../hooks/useAnimations';
import { education } from '../../constants/data';

const Education = () => {
  const [ref, isInView] = useInView(0.3);

  return (
    <section id="education" className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block bg-neo-cyan text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            ACADEMIC QUALIFICATION
          </div>
          <h2 className="section-title">EDUCATION</h2>
          <p className="section-subtitle mx-auto">
            Bachelor of Technology in Information Technology.
          </p>
        </motion.div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            whileHover={{ y: -6, rotate: 1 }}
            className="neo-card bg-white dark:bg-neo-dark-card border-[3px] overflow-hidden"
          >
            {/* Top Folder Header */}
            <div className="bg-neo-yellow text-black border-b-[3px] border-black p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black text-neo-yellow border-2 border-black rounded-xl flex items-center justify-center font-display font-black text-xl shadow-[2px_2px_0px_#FFF]">
                  <FiBookOpen size={24} />
                </div>
                <div>
                  <span className="neo-badge text-[10px]">B.TECH IN INFORMATION TECHNOLOGY</span>
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight mt-0.5">
                    {education.degree}
                  </h3>
                </div>
              </div>

              <div className="bg-neo-pink text-white font-display font-black text-sm px-4 py-2 border-2 border-black shadow-[3px_3px_0px_#000]">
                CGPA: {education.cgpa} / 10.0
              </div>
            </div>

            <div className="p-8 space-y-6">
              {/* Institution Title */}
              <div>
                <h4 className="font-display font-black text-2xl uppercase tracking-tight text-black dark:text-white">
                  {education.institution}
                </h4>
                <p className="font-sans text-base text-gray-700 dark:text-gray-300 font-semibold mt-1">
                  Field of Study: {education.field}
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Duration */}
                <div className="bg-neo-cyan/30 dark:bg-neo-cyan/10 border-2 border-black dark:border-white p-4 rounded-xl shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#FFF] flex items-center gap-3">
                  <FiCalendar className="text-neo-pink dark:text-neo-yellow text-xl shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">DURATION</div>
                    <div className="font-display font-bold text-sm text-black dark:text-white">
                      {education.duration}
                    </div>
                  </div>
                </div>

                {/* CGPA */}
                <div className="bg-neo-lime/40 dark:bg-neo-lime/10 border-2 border-black dark:border-white p-4 rounded-xl shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#FFF] flex items-center gap-3">
                  <FiAward className="text-black dark:text-white text-xl shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">PERFORMANCE</div>
                    <div className="font-display font-bold text-sm text-black dark:text-white">
                      {education.cgpa} CGPA (FIRST CLASS)
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-neo-pink/20 dark:bg-neo-pink/10 border-2 border-black dark:border-white p-4 rounded-xl shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#FFF] flex items-center gap-3">
                  <FiMapPin className="text-neo-cyan text-xl shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">LOCATION</div>
                    <div className="font-display font-bold text-xs sm:text-sm text-black dark:text-white truncate">
                      CHENNAI, TAMIL NADU
                    </div>
                  </div>
                </div>

              </div>

              {/* Coursework Tags */}
              <div className="pt-4 border-t-2 border-black dark:border-white flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mr-2">
                  KEY COURSEWORK:
                </span>
                {['Data Structures', 'Algorithms', 'Database Management', 'Object-Oriented Programming', 'Web Technologies', 'Software Engineering'].map((course) => (
                  <span key={course} className="neo-tag">
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Education;
