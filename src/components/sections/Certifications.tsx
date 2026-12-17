import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiCheckCircle } from 'react-icons/fi';
import { useInView } from '../../hooks/useAnimations';
import { certifications } from '../../constants/data';

const Certifications = () => {
  const [ref, isInView] = useInView(0.2);

  const cardBanners = ['bg-neo-yellow', 'bg-neo-cyan', 'bg-neo-lime', 'bg-neo-pink'];

  return (
    <section
      id="certifications"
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
          <div className="inline-block bg-neo-orange text-black px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            VERIFIED CREDENTIALS
          </div>
          <h2 className="section-title">CERTIFICATIONS</h2>
          <p className="section-subtitle mx-auto">
            Professional certifications from Udemy, Coursera, and Cisco.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, rotate: index % 2 === 0 ? 1 : -1 }}
              className="neo-card bg-white dark:bg-neo-dark-card border-[3px]"
            >
              {/* Card Banner */}
              <div className={`${cardBanners[index % cardBanners.length]} text-black border-b-[3px] border-black p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-2 font-display font-black text-sm uppercase">
                  <FiAward className="text-xl" />
                  <span>{cert.issuer}</span>
                </div>
                <span className="font-mono text-xs font-bold bg-black text-white px-2.5 py-0.5 rounded">
                  {cert.date}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display font-black text-xl uppercase tracking-tight text-black dark:text-white mb-3">
                  {cert.title}
                </h3>

                {cert.duration && (
                  <div className="inline-block bg-gray-100 dark:bg-gray-800 text-black dark:text-white font-mono text-xs font-bold px-3 py-1 border-2 border-black dark:border-white mb-4">
                    DURATION: {cert.duration}
                  </div>
                )}

                <div className="pt-3 border-t-2 border-black dark:border-white flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    <FiCheckCircle /> VERIFIED COMPLETION
                  </span>

                  {cert.credentialUrl && cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-black text-xs uppercase underline text-black dark:text-white hover:text-neo-pink flex items-center gap-1"
                    >
                      VIEW CREDENTIAL <FiExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
