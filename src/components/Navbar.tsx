'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, Download } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Education', 'Projects', 'Experience', 'Contact'];

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/mohd_asad_resume.pdf';
    link.download = 'mohd_asad_resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-effect shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold"
          >
            <span className="gradient-text">&lt;Asad /&gt;</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                whileHover={{ scale: 1.05 }}
                className="text-text-secondary hover:text-accent transition-colors font-medium"
              >
                {link}
              </motion.a>
            ))}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadResume}
              className="px-5 py-2 btn-primary text-white font-semibold rounded-lg flex items-center gap-2 text-sm"
            >
              <Download size={16} />
              Resume
            </motion.button>
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              href="https://github.com/codebyasad-asd"
              target="_blank"
              className="w-9 h-9 flex items-center justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
            >
              <Github size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              href="https://www.linkedin.com/in/mohd-asad-a19a6828b/"
              target="_blank"
              className="w-9 h-9 flex items-center justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              href="mailto:asadmohd0980@gmail.com"
              className="w-9 h-9 flex items-center justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
            >
              <Mail size={18} />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.div 
            className="md:hidden"
            whileTap={{ scale: 0.9 }}
          >
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="w-10 h-10 flex items-center justify-center glass-effect rounded-lg border border-accent/20 text-accent"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </motion.div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 glass-effect rounded-2xl p-4 border border-accent/20 overflow-hidden"
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="block py-3 px-4 text-text-secondary hover:text-accent hover:bg-accent/5 rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </motion.a>
            ))}
            
            {/* Mobile Download Resume */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              onClick={() => {
                handleDownloadResume();
                setIsOpen(false);
              }}
              className="w-full mt-3 px-4 py-3 btn-primary text-white font-semibold rounded-lg flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Download Resume
            </motion.button>
            
            {/* Mobile Social Icons */}
            <div className="flex gap-3 mt-4 pt-4 border-t border-accent/20">
              <a 
                href="https://github.com/codebyasad-asd" 
                target="_blank" 
                className="flex-1 py-3 flex justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/mohd-asad-a19a6828b/" 
                target="_blank" 
                className="flex-1 py-3 flex justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:asadmohd0980@gmail.com" 
                className="flex-1 py-3 flex justify-center glass-effect rounded-lg border border-accent/20 text-text-secondary hover:text-accent transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
