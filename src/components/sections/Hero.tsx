import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiCode, FiArrowRight, FiCheckCircle, FiStar, FiZap } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { personalInfo } from '../../constants/data';
import { useTypewriter } from '../../hooks/useAnimations';
import { scrollToSection } from '../../utils/helpers';

const Hero = () => {
  const typewriterText = useTypewriter(personalInfo.title, 80);

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub', bg: 'bg-neo-cyan hover:bg-cyan-300' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn', bg: 'bg-neo-yellow hover:bg-yellow-300' },
    { icon: SiLeetcode, href: personalInfo.leetcode, label: 'LeetCode', bg: 'bg-neo-orange hover:bg-orange-300' },
  ];

  return (
    <section className="relative min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-70px)] pt-28 sm:pt-32 pb-12 sm:pb-16 flex items-center justify-center bg-neo-bg dark:bg-neo-dark-bg neo-grid-pattern overflow-hidden">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-neo-yellow/20 rounded-full filter blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-neo-pink/20 rounded-full filter blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Bio & Actions */}
          <div className="lg:col-span-7 text-left space-y-4 sm:space-y-5">
            
            {/* Top Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-neo-yellow text-black border-[3px] border-black dark:border-white shadow-neo-sm px-3.5 py-1.5 rounded-xl font-display font-black text-xs uppercase tracking-wider"
            >
              <FiCheckCircle className="text-sm text-black" />
              <span>JAVA BACKEND & AI DEVELOPER</span>
            </motion.div>

            {/* Main Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-black dark:text-white leading-[0.95] tracking-tight uppercase">
                HI, I'M <br />
                <span className="bg-neo-cyan dark:bg-neo-pink text-black dark:text-white px-3 sm:px-4 py-0.5 border-[3px] border-black dark:border-white shadow-neo inline-block mt-1 transform -rotate-1">
                  {personalInfo.name}
                </span>
              </h1>
            </motion.div>

            {/* Typewriter Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-base sm:text-xl lg:text-2xl font-display font-bold text-gray-900 dark:text-gray-100 flex items-center flex-wrap gap-2"
            >
              <span className="bg-neo-yellow dark:bg-neo-purple text-black dark:text-white px-2 py-0.5 border-2 border-black dark:border-white text-xs sm:text-sm uppercase rounded">
                ROLE
              </span>
              <span>{typewriterText}</span>
              <span className="animate-pulse text-neo-pink dark:text-neo-yellow font-mono">_</span>
            </motion.div>

            {/* Bio Intro Description Box */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-sm sm:text-base text-gray-800 dark:text-gray-200 font-sans leading-relaxed border-l-4 border-black dark:border-neo-cyan pl-3.5 bg-white/80 dark:bg-neo-dark-card/80 p-3 sm:p-3.5 rounded-r-2xl border-[3px] border-black dark:border-white shadow-neo-sm"
            >
              Crafting high-scale healthcare & enterprise applications with <strong className="bg-neo-yellow/80 dark:bg-neo-yellow/30 px-1">Java, Spring Boot, React.js</strong>, and AI models. Infosys Springboard & Cothon Solutions Alum.
            </motion.p>

            {/* Action CTAs & Social Links Container */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('projects')}
                className="neo-btn-primary text-sm sm:text-base px-5 sm:px-6 py-3 min-h-[44px] justify-center"
              >
                <FiCode className="text-lg" />
                <span>EXPLORE WORK</span>
                <FiArrowRight className="text-lg" />
              </motion.button>
              
              <motion.a
                href={personalInfo.resumeUrl}
                download
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="neo-btn-secondary text-sm sm:text-base px-5 sm:px-6 py-3 min-h-[44px] justify-center"
              >
                <FiDownload className="text-lg" />
                <span>GET RESUME</span>
              </motion.a>

              {/* Social Icons Inline */}
              <div className="flex items-center justify-center sm:justify-start gap-2.5 pt-1 sm:pt-0 sm:ml-2">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, rotate: -4 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 text-black border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#FFF] rounded-xl ${social.bg} transition-all min-w-[44px] min-h-[44px] flex items-center justify-center`}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Dynamic Neubrutalist Portrait Showcase (Luxe Inspired) */}
          <div className="lg:col-span-5 flex justify-center relative mt-4 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[280px] sm:max-w-sm"
            >
              
              {/* Dynamic Neubrutalist Offset Pop Background Shapes */}
              <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full bg-neo-pink rounded-[32px] sm:rounded-[40px] border-[3px] sm:border-[4px] border-black dark:border-white transform -rotate-3 z-0" />
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-full h-full bg-neo-yellow rounded-[32px] sm:rounded-[40px] border-[3px] sm:border-[4px] border-black dark:border-white transform rotate-3 z-0" />

              {/* Main Cutout Portrait Container */}
              <div className="relative z-10 bg-neo-cyan dark:bg-neo-purple border-[3px] sm:border-[4px] border-black dark:border-white rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-neo-lg dark:shadow-neo-dark-lg p-2.5 sm:p-3">
                
                {/* Portrait Image */}
                <div className="relative aspect-[3/4] rounded-[22px] sm:rounded-[28px] overflow-hidden border-[3px] border-black dark:border-white shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
                  <img
                    src="/jaikumar-avatar.jpg"
                    alt="Jaikumar R"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Subtle Image Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Badge 1 (Top Left): CGPA */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                whileHover={{ scale: 1.08, rotate: -4 }}
                className="hidden sm:flex absolute -top-3 -left-6 z-20 bg-white dark:bg-neo-dark-card text-black dark:text-white border-[3px] border-black dark:border-white px-3.5 py-2 rounded-2xl shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#FFF] items-center gap-2"
              >
                <div className="p-1.5 bg-neo-yellow text-black border-2 border-black rounded-xl">
                  <FiStar size={16} className="fill-black" />
                </div>
                <div>
                  <div className="font-display font-black text-sm leading-none">8.4 CGPA</div>
                  <div className="font-mono text-[9px] font-bold text-gray-700 dark:text-gray-300">IT HONORS</div>
                </div>
              </motion.div>

              {/* Floating Badge 2 (Top Right): LeetCode */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={{ scale: 1.08, rotate: 4 }}
                className="hidden sm:flex absolute -top-1 -right-6 z-20 bg-white dark:bg-neo-dark-card text-black dark:text-white border-[3px] border-black dark:border-white px-3.5 py-2 rounded-2xl shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#FFF] items-center gap-2"
              >
                <div className="p-1.5 bg-neo-pink text-white border-2 border-black rounded-xl">
                  <FiZap size={16} />
                </div>
                <div>
                  <div className="font-display font-black text-sm leading-none">100+ SOLVED</div>
                  <div className="font-mono text-[9px] font-bold text-gray-700 dark:text-gray-300">LEETCODE</div>
                </div>
              </motion.div>

              {/* Floating Badge 3 (Bottom Right): Title Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                whileHover={{ scale: 1.06 }}
                className="absolute -bottom-3 right-0 sm:-bottom-5 sm:right-2 z-20 bg-neo-lime text-black border-[3px] border-black shadow-[4px_4px_0px_#000] px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl flex items-center gap-2"
              >
                <div className="p-1 bg-black text-white rounded-lg">
                  <FiCheckCircle size={14} />
                </div>
                <div>
                  <div className="font-display font-black text-xs uppercase tracking-tight leading-tight">
                    Jaikumar R
                  </div>
                  <div className="font-mono text-[9px] sm:text-[10px] font-bold opacity-90">
                    Java & Spring Boot Dev
                  </div>
                </div>
              </motion.div>

              {/* Mobile Only Clean Highlights Row below image */}
              <div className="flex sm:hidden justify-between gap-2 mt-4 relative z-20">
                <div className="bg-white dark:bg-neo-dark-card text-black dark:text-white border-2 border-black dark:border-white px-2.5 py-1.5 rounded-xl shadow-[2px_2px_0px_#000] flex items-center gap-1.5 flex-1 justify-center">
                  <FiStar size={13} className="text-neo-yellow fill-neo-yellow" />
                  <span className="font-display font-black text-xs">8.4 CGPA</span>
                </div>
                <div className="bg-white dark:bg-neo-dark-card text-black dark:text-white border-2 border-black dark:border-white px-2.5 py-1.5 rounded-xl shadow-[2px_2px_0px_#000] flex items-center gap-1.5 flex-1 justify-center">
                  <FiZap size={13} className="text-neo-pink" />
                  <span className="font-display font-black text-xs">100+ LEETCODE</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
