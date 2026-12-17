import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheckCircle, FiArrowUpRight } from 'react-icons/fi';
import { useInView } from '../../hooks/useAnimations';
import { projects } from '../../constants/data';

const Projects = () => {
  const [ref, isInView] = useInView(0.2);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section id="projects" className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative" ref={ref as any}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-block bg-neo-pink text-white px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
              PRODUCTION PORTFOLIO
            </div>
            <h2 className="section-title">FEATURED PROJECTS</h2>
            <p className="section-subtitle mx-auto">
              Real-world healthcare and education platforms engineered with Java, Spring Boot, and React.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 font-display font-black text-sm uppercase border-[3px] border-black dark:border-white transition-all cursor-pointer ${
                  filter === category
                    ? 'bg-neo-yellow text-black shadow-neo dark:shadow-neo-dark'
                    : 'bg-white dark:bg-neo-dark-card text-black dark:text-white hover:bg-neo-cyan dark:hover:bg-neo-purple hover:text-black shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF]'
                }`}
              >
                {category} ({category === 'All' ? projects.length : projects.filter(p => p.category === category).length})
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isInView={isInView}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  isInView: boolean;
  onClick: () => void;
}

const ProjectCard = ({ project, index, isInView, onClick }: ProjectCardProps) => {
  const cardBanners = ['bg-neo-cyan', 'bg-neo-yellow', 'bg-neo-lime', 'bg-neo-pink'];
  const bannerBg = cardBanners[index % cardBanners.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, rotate: index % 2 === 0 ? 1 : -1 }}
      onClick={onClick}
      className="neo-card bg-white dark:bg-neo-dark-card flex flex-col justify-between cursor-pointer group"
    >
      <div>
        {/* Top Neubrutalist Banner */}
        <div className={`${bannerBg} text-black border-b-[3px] border-black p-4 flex items-center justify-between`}>
          <span className="font-mono text-xs font-black uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded">
            {project.category}
          </span>
          <span className="font-mono text-xs font-bold">{project.timeline}</span>
        </div>

        <div className="p-6">
          <h3 className="font-display font-black text-2xl uppercase tracking-tight text-black dark:text-white mb-2 group-hover:text-neo-pink dark:group-hover:text-neo-yellow transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <FiArrowUpRight className="text-2xl transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </h3>

          <p className="text-gray-800 dark:text-gray-200 font-sans text-sm mb-4 font-medium line-clamp-3">
            {project.description}
          </p>

          {/* Key Metric Pill */}
          {project.achievements && project.achievements[0] && (
            <div className="bg-neo-yellow/30 dark:bg-neo-yellow/10 border-2 border-black dark:border-white p-2.5 rounded-lg mb-4 text-xs font-mono font-bold text-black dark:text-white flex items-center gap-2">
              <span className="text-neo-pink font-black">★</span>
              <span className="truncate">{project.achievements[0]}</span>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="neo-tag text-[10px]">
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-0.5 bg-neo-yellow text-black font-mono font-bold text-[10px] border border-black">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-0 flex justify-between items-center text-xs font-display font-black uppercase border-t-2 border-black dark:border-white pt-3">
        <span className="text-gray-600 dark:text-gray-400">CLICK FOR DETAILS</span>
        <span className="bg-black text-white dark:bg-white dark:text-black px-3 py-1 rounded shadow-[2px_2px_0px_#000]">
          VIEW DETAILS →
        </span>
      </div>
    </motion.div>
  );
};

interface ProjectModalProps {
  project: typeof projects[0] | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="neo-card bg-white dark:bg-neo-dark-card max-w-3xl w-full max-h-[90vh] overflow-y-auto relative border-[4px] shadow-neo-lg dark:shadow-neo-dark-lg"
        >
          {/* Modal Header */}
          <div className="bg-neo-yellow text-black border-b-[3px] border-black p-6 flex items-center justify-between sticky top-0 z-10">
            <div>
              <span className="neo-badge mb-1 text-[10px]">{project.category} PLATFORM</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-black text-white border-2 border-black shadow-[2px_2px_0px_#FFF] hover:bg-neo-pink transition-colors cursor-pointer rounded-xl"
              aria-label="Close modal"
            >
              <FiX size={22} />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Description */}
            <div>
              <h4 className="font-display font-black text-lg uppercase tracking-tight text-black dark:text-white mb-2">
                OVERVIEW
              </h4>
              <p className="text-gray-800 dark:text-gray-200 font-sans text-base leading-relaxed">
                {project.description}
              </p>
              <p className="font-mono text-xs font-bold text-gray-700 dark:text-gray-300 mt-2">
                TIMELINE: {project.timeline}
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="font-display font-black text-lg uppercase tracking-tight text-black dark:text-white mb-3">
                TECH STACK & TOOLS
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-neo-cyan text-black font-mono font-bold text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Achievements */}
            <div>
              <h4 className="font-display font-black text-lg uppercase tracking-tight text-black dark:text-white mb-3">
                KEY IMPACT & ACHIEVEMENTS
              </h4>
              <ul className="space-y-3 font-sans font-medium">
                {project.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white p-3 rounded-lg border-2 border-black dark:border-white shadow-[2px_2px_0px_#000]">
                    <FiCheckCircle className="text-neo-pink dark:text-neo-yellow text-lg shrink-0 mt-0.5" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Links */}
            <div className="pt-4 border-t-2 border-black dark:border-white flex flex-wrap gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-primary"
                >
                  <FiGithub size={20} />
                  <span>VIEW GITHUB REPO</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-secondary"
                >
                  <FiExternalLink size={20} />
                  <span>LIVE DEMO</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Projects;
