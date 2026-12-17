import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon, FiZap } from 'react-icons/fi';
import { useTheme } from '../../contexts/ThemeContext';
import { scrollToSection } from '../../utils/helpers';
import { useScrollPosition } from '../../hooks/useAnimations';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const scrollPosition = useScrollPosition();

  const navItems = [
    { label: 'About', href: 'about' },
    { label: 'Experience', href: 'experience' },
    { label: 'Projects', href: 'projects' },
    { label: 'Skills', href: 'skills' },
    { label: 'Education', href: 'education' },
    { label: 'Contact', href: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 px-3 sm:px-6 pt-3 pb-2 ${
        scrollPosition > 20 ? 'py-3' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto bg-white dark:bg-neo-dark-card border-[3px] border-black dark:border-white shadow-neo dark:shadow-neo-dark rounded-2xl px-4 sm:px-6 py-3 transition-all">
        <div className="flex items-center justify-between">
          {/* Logo Badge */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="bg-neo-yellow text-black font-display font-black text-xl px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000] rounded-lg flex items-center gap-1.5">
              <span>JAIKUMAR</span>
              <span className="text-xs bg-black text-white px-1.5 py-0.5 rounded font-mono">DEV</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-xs font-bold font-mono bg-neo-lime text-black border-2 border-black px-2.5 py-0.5 rounded-full shadow-[2px_2px_0px_#000]">
              <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse"></span>
              <span>AVAILABLE FOR HIRE</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <motion.button
                key={item.href}
                whileHover={{ y: -2 }}
                whileTap={{ y: 1 }}
                onClick={() => handleNavClick(item.href)}
                className="px-3.5 py-1.5 font-display font-bold text-sm uppercase text-black dark:text-white hover:bg-neo-cyan dark:hover:bg-neo-pink hover:text-black border-2 border-transparent hover:border-black dark:hover:border-white hover:shadow-[3px_3px_0px_#000] dark:hover:shadow-[3px_3px_0px_#FFF] rounded-lg transition-all"
              >
                {item.label}
              </motion.button>
            ))}
            
            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="ml-2 p-2.5 bg-neo-yellow dark:bg-neo-purple text-black dark:text-white border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] rounded-xl font-bold cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FiMoon size={18} className="stroke-[2.5]" /> : <FiSun size={18} className="stroke-[2.5]" />}
            </motion.button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center space-x-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-neo-yellow dark:bg-neo-purple text-black dark:text-white border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] rounded-xl font-bold cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-neo-cyan text-black border-2 border-black shadow-[2px_2px_0px_#000] rounded-xl font-bold cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-3 pt-3 border-t-2 border-black dark:border-white overflow-hidden"
            >
              <div className="flex flex-col space-y-2 py-2">
                {navItems.map((item) => (
                  <motion.button
                    key={item.href}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left font-display font-black text-base uppercase px-4 py-2 bg-gray-100 dark:bg-gray-800 text-black dark:text-white hover:bg-neo-yellow hover:text-black border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] rounded-lg transition-all flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <FiZap size={16} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
