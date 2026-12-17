import { motion } from 'framer-motion';
import { FiAward, FiStar, FiArrowUpRight } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { useInView } from '../../hooks/useAnimations';
import { achievements } from '../../constants/data';

const Achievements = () => {
  const [ref, isInView] = useInView(0.2);

  const iconMap: Record<string, any> = {
    code: SiLeetcode,
    certificate: FiAward,
    workshop: FiStar,
  };

  const cardBanners = ['bg-neo-yellow', 'bg-neo-cyan', 'bg-neo-pink'];

  return (
    <section
      id="achievements"
      className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative"
      ref={ref as any}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block bg-neo-yellow text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            RECOGNITION & MILESTONES
          </div>
          <h2 className="section-title">ACHIEVEMENTS</h2>
          <p className="section-subtitle mx-auto">
            Problem-solving milestones, workshops, and technical credentials.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || FiStar;
            const bannerBg = cardBanners[index % cardBanners.length];

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, rotate: index % 2 === 0 ? 2 : -2 }}
                className="neo-card bg-white dark:bg-neo-dark-card border-[3px] flex flex-col justify-between"
              >
                <div>
                  <div className={`${bannerBg} text-black border-b-[3px] border-black p-4 flex items-center justify-between`}>
                    <div className="p-2 bg-black text-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#FFF]">
                      <Icon size={20} />
                    </div>
                    {achievement.date && (
                      <span className="font-mono text-xs font-bold bg-white text-black px-2 py-0.5 border border-black">
                        {achievement.date}
                      </span>
                    )}
                  </div>

                  <div className="p-6 text-left">
                    <h3 className="font-display font-black text-xl uppercase tracking-tight text-black dark:text-white mb-2">
                      {achievement.title}
                    </h3>

                    <p className="text-gray-800 dark:text-gray-200 font-sans text-sm font-medium mb-4">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {achievement.link && (
                  <div className="p-6 pt-0">
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-primary w-full justify-center text-xs"
                    >
                      <span>VIEW PROFILE</span>
                      <FiArrowUpRight size={16} />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
