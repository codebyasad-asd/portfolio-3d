'use client';
import { motion } from 'framer-motion';
import { Download, Code, Briefcase, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Mohd_Asad_Resume.pdf';
    link.download = 'Mohd_Asad_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 md:pt-0">
      {/* Modern Vibrant Background */}
      <div className="absolute inset-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E27] via-[#1A1F3A] to-[#0A0E27]"></div>
        
        {/* Mesh Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-40"></div>
        
        {/* Animated Orbs - OPTIMIZED */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-blue rounded-full blur-3xl"
          style={{ willChange: 'transform, opacity' }}
        ></motion.div>
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-accent-purple rounded-full blur-3xl"
          style={{ willChange: 'transform, opacity' }}
        ></motion.div>

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent-cyan rounded-full blur-3xl"
          style={{ willChange: 'transform, opacity' }}
        ></motion.div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(79, 70, 229, 0.5) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(79, 70, 229, 0.5) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-full mb-6 border border-accent-blue/30"
            >
              <motion.div 
                className="w-2 h-2 bg-success rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              ></motion.div>
              <span className="text-text-secondary text-sm font-medium flex items-center gap-1">
                <Sparkles size={14} className="text-gold" />
                Available for Opportunities
              </span>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-accent-cyan text-lg mb-3 font-medium"
            >
              Hello, I'm
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl font-bold mb-4 text-text-primary"
            >
              Mohd Asad
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-4xl font-bold mb-6"
            >
              <span className="gradient-text">Full-Stack Developer</span>
              <br />
              <span className="text-text-secondary text-xl md:text-3xl">& AI Enthusiast</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-text-muted text-lg mb-8 max-w-xl leading-relaxed"
            >
              B.Tech CSE student at <span className="text-text-secondary font-semibold">St. Martin's Engineering College</span> specializing in 
              building scalable web applications, AI solutions, and cybersecurity. 
              Currently interning at <span className="text-accent-purple font-semibold">Elevate Labs</span>.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              <div className="glass-effect border border-accent-blue/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent mb-1">7.5</div>
                <div className="text-text-muted text-sm">CGPA</div>
              </div>
              <div className="glass-effect border border-accent-purple/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-accent-purple to-accent-cyan bg-clip-text text-transparent mb-1">6+</div>
                <div className="text-text-muted text-sm">Projects</div>
              </div>
              <div className="glass-effect border border-accent-cyan/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-accent-cyan to-gold bg-clip-text text-transparent mb-1">3+</div>
                <div className="text-text-muted text-sm">Internships</div>
              </div>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadResume}
                className="px-8 py-4 btn-primary text-white font-semibold rounded-xl flex items-center gap-2 shadow-glow-blue"
              >
                <Download size={20} />
                Download Resume
              </motion.button>
              
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-8 py-4 btn-secondary text-accent-blue font-semibold rounded-xl flex items-center gap-2"
              >
                View Projects
                <ArrowRight size={20} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: Interactive Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden md:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Main Card */}
              <motion.div 
                className="modern-card p-8 rounded-3xl"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-6">
                  {/* Profile */}
                  <div className="text-center border-b border-accent-blue/20 pb-6">
                    <motion.div 
                      className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-4xl font-bold text-white shadow-glow-blue"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      MA
                    </motion.div>
                    <h3 className="text-2xl font-bold text-text-primary mb-2">Mohd Asad</h3>
                    <p className="text-accent-blue font-medium">Full-Stack Developer</p>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 glass-effect rounded-xl border border-accent-blue/20 hover:border-accent-blue/40 transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent-blue to-accent-purple rounded-xl flex items-center justify-center shadow-glow-blue">
                        <Code className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-text-muted">Specialization</div>
                        <div className="text-text-primary font-semibold">Web Development & AI</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 glass-effect rounded-xl border border-accent-purple/20 hover:border-accent-purple/40 transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-xl flex items-center justify-center shadow-glow-purple">
                        <Briefcase className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-text-muted">Current Role</div>
                        <div className="text-text-primary font-semibold">Cybersecurity Intern</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 glass-effect rounded-xl border border-accent-cyan/20 hover:border-accent-cyan/40 transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent-cyan to-gold rounded-xl flex items-center justify-center">
                        <Award className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-text-muted">Academic Excellence</div>
                        <div className="text-text-primary font-semibold">7.5 CGPA</div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Button */}
                  <div className="pt-4 border-t border-accent-blue/20">
                    <motion.a 
                      href="#contact"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 btn-primary text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                    >
                      Get In Touch
                      <ArrowRight size={18} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>

              {/* Floating Icons */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-accent-blue to-accent-purple rounded-2xl backdrop-blur-sm border border-accent-blue/30 flex items-center justify-center shadow-glow-blue"
                style={{ willChange: 'transform' }}
              >
                <Code className="text-white" size={32} />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-gold to-accent-cyan rounded-2xl backdrop-blur-sm border border-gold/30 flex items-center justify-center"
                style={{ willChange: 'transform' }}
              >
                <Sparkles className="text-white" size={32} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
        style={{ willChange: 'transform' }}
      >
        <div className="w-6 h-10 border-2 border-accent-blue/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-1.5 h-3 bg-gradient-to-b from-accent-blue to-accent-purple rounded-full mt-2"
            style={{ willChange: 'transform' }}
          />
        </div>
      </motion.div>
    </section>
  );
}