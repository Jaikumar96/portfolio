import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import emailjs from '@emailjs/browser';
import { useInView } from '../../hooks/useAnimations';
import { personalInfo } from '../../constants/data';
import { validateEmail } from '../../utils/helpers';

const Contact = () => {
  const [ref, isInView] = useInView(0.2);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('PLEASE FILL IN ALL REQUIRED FIELDS (NAME, EMAIL, MESSAGE).');
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus('error');
      setErrorMessage('PLEASE ENTER A VALID EMAIL ADDRESS.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: personalInfo.email,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Email send error:', error);
      setStatus('error');
      setErrorMessage('FAILED TO SEND MESSAGE. PLEASE EMAIL DIRECTLY VIA JAIKUMARFOCUS@GMAIL.COM');
    }
  };

  const contactInfo = [
    { icon: FiMail, label: 'EMAIL DIRECT', value: personalInfo.email, href: `mailto:${personalInfo.email}`, bg: 'bg-neo-yellow' },
    { icon: FiPhone, label: 'PHONE / WHATSAPP', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, bg: 'bg-neo-cyan' },
    { icon: FiMapPin, label: 'LOCATION', value: personalInfo.location, href: null, bg: 'bg-neo-lime' },
  ];

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub', bg: 'bg-neo-cyan hover:bg-cyan-300' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn', bg: 'bg-neo-yellow hover:bg-yellow-300' },
    { icon: SiLeetcode, href: personalInfo.leetcode, label: 'LeetCode', bg: 'bg-neo-pink text-white hover:bg-pink-400' },
  ];

  return (
    <section id="contact" className="section-padding bg-neo-bg dark:bg-neo-dark-bg relative" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block bg-neo-pink text-white px-4 py-1 border-[3px] border-black dark:border-white shadow-neo-sm font-display font-black text-xs uppercase tracking-widest mb-3">
            START A CONVERSATION
          </div>
          <h2 className="section-title">LET'S CONNECT</h2>
          <p className="section-subtitle mx-auto">
            Available for full-time backend roles, contract projects, and technical discussions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="neo-card p-8 bg-white dark:bg-neo-dark-card border-[3px]">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-black dark:text-white mb-2">
                GET IN TOUCH
              </h3>
              <p className="text-gray-800 dark:text-gray-200 font-sans text-sm font-medium mb-6">
                Open to Java/Spring Boot development opportunities and AI project collaborations. Drop me a line!
              </p>

              {/* Direct Details Cards */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.label}
                    className="border-2 border-black dark:border-white rounded-xl p-3.5 bg-gray-50 dark:bg-gray-800 shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] flex items-center gap-3.5"
                  >
                    <div className={`p-3 text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] ${info.bg}`}>
                      <info.icon size={20} />
                    </div>
                    <div className="overflow-hidden">
                      <div className="font-mono text-[10px] font-black uppercase text-gray-600 dark:text-gray-400 tracking-wider">
                        {info.label}
                      </div>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="font-display font-bold text-sm text-black dark:text-white hover:underline truncate block"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="font-display font-bold text-sm text-black dark:text-white truncate">
                          {info.value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Buttons Box */}
            <div className="neo-card p-6 bg-neo-yellow dark:bg-neo-dark-card text-black dark:text-white border-[3px]">
              <h4 className="font-display font-black text-lg uppercase tracking-tight mb-3">
                DIRECT PROFILES
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3.5 text-black border-2 border-black shadow-[3px_3px_0px_#000] rounded-xl font-bold flex-1 flex justify-center items-center ${social.bg}`}
                    aria-label={social.label}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Neubrutalist Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 neo-card p-8 bg-white dark:bg-neo-dark-card border-[3px]"
          >
            <div className="border-b-[3px] border-black dark:border-white pb-4 mb-6">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-black dark:text-white">
                SEND A DIRECT MESSAGE
              </h3>
              <span className="font-mono text-xs font-bold text-gray-700 dark:text-gray-300">
                RESPONDS WITHIN 24 HOURS
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-display font-black text-xs uppercase tracking-wider text-black dark:text-white mb-2">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 min-h-[44px] bg-neo-bg dark:bg-neo-dark-bg border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] font-sans font-bold text-base text-black dark:text-white focus:outline-none focus:bg-white rounded-xl"
                  placeholder="e.g. Alex Turner"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-display font-black text-xs uppercase tracking-wider text-black dark:text-white mb-2">
                  YOUR EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 min-h-[44px] bg-neo-bg dark:bg-neo-dark-bg border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] font-sans font-bold text-base text-black dark:text-white focus:outline-none focus:bg-white rounded-xl"
                  placeholder="alex@company.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block font-display font-black text-xs uppercase tracking-wider text-black dark:text-white mb-2">
                  SUBJECT / TOPIC
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 min-h-[44px] bg-neo-bg dark:bg-neo-dark-bg border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] font-sans font-bold text-base text-black dark:text-white focus:outline-none focus:bg-white rounded-xl"
                  placeholder="e.g. Backend Opportunity / Project Inquiry"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-display font-black text-xs uppercase tracking-wider text-black dark:text-white mb-2">
                  MESSAGE DETAILS *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 min-h-[120px] bg-neo-bg dark:bg-neo-dark-bg border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#FFF] font-sans font-bold text-base text-black dark:text-white focus:outline-none focus:bg-white resize-none rounded-xl"
                  placeholder="Tell me about your team, tech stack, or project goals..."
                />
              </div>

              {/* Status Notifications */}
              {status === 'success' && (
                <div className="p-4 bg-neo-lime text-black border-2 border-black font-mono font-bold text-xs flex items-center gap-2 shadow-[3px_3px_0px_#000]">
                  <FiCheckCircle size={18} />
                  <span>MESSAGE SENT SUCCESSFULLY! I WILL GET BACK TO YOU SOON.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-neo-pink text-white border-2 border-black font-mono font-bold text-xs flex items-center gap-2 shadow-[3px_3px_0px_#000]">
                  <FiAlertTriangle size={18} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full neo-btn-primary justify-center text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiSend size={22} />
                <span>{status === 'sending' ? 'SENDING MESSAGE...' : 'SEND MESSAGE NOW'}</span>
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
