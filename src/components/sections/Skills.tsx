import { motion } from 'framer-motion';
import {
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiGit,
  SiLinux,
  SiPython,
  SiDocker,
  SiKubernetes,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { useInView } from '../../hooks/useAnimations';
import { skills } from '../../constants/data';

const Skills = () => {
  const [ref, isInView] = useInView(0.2);

  const iconMap: Record<string, any> = {
    Java: FaJava,
    'Spring Boot': SiSpringboot,
    MySQL: SiMysql,
    PostgreSQL: SiPostgresql,
    'React.js': SiReact,
    JavaScript: SiJavascript,
    'HTML/CSS': SiHtml5,
    Git: SiGit,
    'Kali Linux': SiLinux,
    Python: SiPython,
    Docker: SiDocker,
    Kubernetes: SiKubernetes,
  };

  const popColors = ['bg-neo-yellow', 'bg-neo-cyan', 'bg-neo-pink', 'bg-neo-lime', 'bg-neo-orange', 'bg-neo-purple'];

  return (
    <section id="skills" className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block bg-neo-lime text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            TECHNICAL PROFICIENCY
          </div>
          <h2 className="section-title">SKILLS & EXPERTISE</h2>
          <p className="section-subtitle mx-auto">
            Battle-tested backend stack, database optimization, frontend tools, and cybersecurity tools.
          </p>
        </motion.div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {Object.entries(skills).map(([category, skillList], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="neo-card p-6 sm:p-8 bg-white dark:bg-neo-dark-card border-[3px]"
            >
              <div className="flex items-center justify-between border-b-[3px] border-black dark:border-white pb-4 mb-6">
                <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-black dark:text-white">
                  {category}
                </h3>
                <span className="neo-badge text-[10px]">{skillList.length} SKILLS</span>
              </div>

              <div className="space-y-5">
                {skillList.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    icon={iconMap[skill.name]}
                    delay={catIndex * 0.1 + index * 0.08}
                    isInView={isInView}
                    colorClass={popColors[(catIndex + index) % popColors.length]}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages & Communication Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-neo-yellow text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            COMMUNICATION
          </div>
          <h3 className="font-display font-black text-3xl uppercase text-black dark:text-white mb-6">
            SPOKEN LANGUAGES
          </h3>

          <div className="flex flex-wrap justify-center gap-6 max-w-xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.05, y: -4, rotate: -2 }}
              className="neo-card px-8 py-5 bg-neo-cyan text-black border-[3px] flex-1 min-w-[200px]"
            >
              <div className="font-display font-black text-2xl uppercase">TAMIL</div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded mt-1 inline-block">
                NATIVE / MOTHER TONGUE
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -4, rotate: 2 }}
              className="neo-card px-8 py-5 bg-neo-pink text-white border-[3px] flex-1 min-w-[200px]"
            >
              <div className="font-display font-black text-2xl uppercase">ENGLISH</div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded mt-1 inline-block">
                PROFESSIONAL / FLUENT
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

interface SkillBarProps {
  skill: { name: string; level: number };
  icon?: any;
  delay: number;
  isInView: boolean;
  colorClass: string;
}

const SkillBar = ({ skill, icon: Icon, delay, isInView, colorClass }: SkillBarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between text-sm font-display font-bold text-black dark:text-white">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="text-lg" />}
          <span>{skill.name}</span>
        </div>
        <span className="font-mono font-black text-xs bg-black text-white dark:bg-white dark:text-black px-2 py-0.5 rounded">
          {skill.level}%
        </span>
      </div>

      {/* Neubrutalist Outlined Progress Track */}
      <div className="h-4 bg-gray-100 dark:bg-gray-800 border-2 border-black dark:border-white p-0.5 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#FFF] rounded-md overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ delay: delay + 0.1, duration: 0.9, ease: 'easeOut' }}
          className={`h-full ${colorClass} border-r-2 border-black`}
        />
      </div>
    </motion.div>
  );
};

export default Skills;
