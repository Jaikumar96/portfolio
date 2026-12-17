import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { personalInfo } from '../../constants/data';
import Marquee from '../common/Marquee';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub', bg: 'bg-neo-cyan hover:bg-cyan-300' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn', bg: 'bg-neo-yellow hover:bg-yellow-300' },
    { icon: SiLeetcode, href: personalInfo.leetcode, label: 'LeetCode', bg: 'bg-neo-pink text-white hover:bg-pink-400' },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email', bg: 'bg-neo-lime hover:bg-lime-300' },
  ];

  return (
    <footer className="bg-neo-bg dark:bg-neo-dark-bg text-black dark:text-white relative border-t-[3px] border-black dark:border-white">
      
      {/* Bottom Wrap Marquee Banner */}
      <Marquee
        items={['JAVA 17 DEVELOPER', 'SPRING BOOT PLATFORMS', 'HEALTHCARE TECH', 'AI REPORTING', 'LEETCODE 100+', 'OPEN FOR WORK']}
        bgClass="bg-neo-yellow text-black"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="inline-block bg-black text-white px-3 py-1 font-display font-black text-2xl uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#FFE600]">
              {personalInfo.name}
            </div>
            <p className="font-sans font-bold text-gray-700 dark:text-gray-300 text-sm max-w-sm">
              Passionate Software Developer & AI Enthusiast specializing in Java, Spring Boot, React.js, and Enterprise Healthcare Tech.
            </p>
          </div>

          {/* Quick Nav Col */}
          <div className="md:col-span-3">
            <h4 className="font-display font-black text-lg uppercase tracking-tight mb-4 text-black dark:text-white">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 font-display font-bold text-sm">
              {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase());
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:underline hover:text-neo-pink dark:hover:text-neo-yellow transition-colors cursor-pointer uppercase"
                  >
                    → {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Col */}
          <div className="md:col-span-4">
            <h4 className="font-display font-black text-lg uppercase tracking-tight mb-4 text-black dark:text-white">
              CONNECT & PROFILES
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, rotate: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 text-black border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] rounded-xl font-bold cursor-pointer ${social.bg}`}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>

            {/* Back to Top tactile button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="neo-btn-secondary text-xs uppercase py-2.5 px-4"
            >
              <FiArrowUp size={16} />
              <span>BACK TO TOP</span>
            </motion.button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-2 border-black dark:border-white flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono font-bold text-gray-700 dark:text-gray-300">
          <div>
            © {currentYear} {personalInfo.name}. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
