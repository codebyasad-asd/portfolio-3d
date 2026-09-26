'use client';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Cpu, Zap, Brain } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: <Code2 size={40} />,
      title: 'Full-Stack Development',
      description: 'React, Next.js, Node.js, Angular, Django, FastAPI',
      color: 'from-royal-500 to-royal-700',
    },
    {
      icon: <Cpu size={40} />,
      title: 'AI & Machine Learning',
      description: 'OpenCV, NLP, YOLO, RAG, Prompt Engineering',
      color: 'from-gold-500 to-gold-700',
    },
    {
      icon: <Database size={40} />,
      title: 'Database & Backend',
      description: 'MySQL, MongoDB, SQLite, REST APIs',
      color: 'from-highlight to-royal-600',
    },
    {
      icon: <Globe size={40} />,
      title: 'Cybersecurity',
      description: 'Network Security, Threat Analysis, Security Protocols',
      color: 'from-royal-600 to-highlight',
    },
  ];

  const languages = ['Java', 'Python', 'JavaScript', 'C'];
  const techs = ['React', 'Next.js', 'Node.js', 'TensorFlow', 'Docker', 'AWS'];

  return (
    <section id="about" className="min-h-screen py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-royal-700 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-morphism rounded-full mb-4 border border-royal-500/30"
            >
              <Brain className="text-gold-400" size={20} />
              <span className="text-royal-300 font-semibold">About Me</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              <span className="gradient-text">Crafting Digital Excellence</span>
            </motion.h2>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100px' }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-royal-500 to-gold-500 mx-auto rounded-full"
            ></motion.div>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Left Column - Description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="glass-morphism p-8 rounded-2xl border border-royal-500/30 card-3d">
                <Zap className="text-gold-400 mb-4" size={32} />
                <p className="text-royal-200 text-lg leading-relaxed mb-4">
                  I'm a passionate <span className="text-gold-400 font-semibold">B.Tech Computer Science</span> student at{' '}
                  <span className="text-royal-400 font-semibold">St. Martin's Engineering College</span>, Hyderabad, 
                  with a burning desire to revolutionize the digital landscape.
                </p>
                <p className="text-royal-200 text-lg leading-relaxed mb-4">
                  Currently interning at <span className="text-highlight font-semibold">Elevate Labs</span> in 
                  cybersecurity, I'm on a mission to build innovative solutions that marry{' '}
                  <span className="gradient-text font-semibold">AI, Security, and Beautiful UX</span>.
                </p>
                <p className="text-royal-200 text-lg leading-relaxed">
                  From crafting pixel-perfect interfaces to architecting robust backend systems, 
                  I thrive at the intersection of <span className="text-gold-400 font-semibold">creativity and code</span>.
                </p>
              </div>

              {/* Programming Languages */}
              <div className="glass-morphism p-6 rounded-2xl border border-royal-500/30">
                <h3 className="text-2xl font-bold text-gold-400 mb-4 flex items-center gap-2">
                  <Code2 size={24} />
                  Core Languages
                </h3>
                <div className="flex flex-wrap gap-3">
                  {languages.map((lang, index) => (
                    <motion.span
                      key={lang}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.1, 
                        backgroundColor: 'rgba(124, 58, 237, 0.3)',
                        borderColor: '#f59e0b'
                      }}
                      className="px-5 py-2 glass-morphism rounded-xl border border-royal-500/30 text-royal-200 font-semibold cursor-pointer"
                    >
                      {lang}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="glass-morphism p-6 rounded-2xl border border-royal-500/30">
                <h3 className="text-2xl font-bold text-gold-400 mb-4 flex items-center gap-2">
                  <Cpu size={24} />
                  Tech Arsenal
                </h3>
                <div className="flex flex-wrap gap-3">
                  {techs.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: 'rgba(245, 158, 11, 0.2)',
                        borderColor: '#7c3aed'
                      }}
                      className="px-5 py-2 glass-morphism rounded-xl border border-gold-500/30 text-gold-300 font-semibold cursor-pointer"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - 3D Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Floating Card */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="glass-morphism p-8 rounded-3xl border border-royal-500/30 card-3d relative overflow-hidden"
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer"></div>
                  
                  {/* Stats Grid */}
                  <div className="space-y-6 relative z-10">
                    <div className="text-center pb-6 border-b border-royal-700/50">
                      <motion.div 
                        className="text-6xl font-bold gradient-text mb-2"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        7.5
                      </motion.div>
                      <div className="text-royal-300">CGPA</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 glass-morphism rounded-xl border border-royal-600/30">
                        <div className="text-3xl font-bold text-gold-400 mb-1">6+</div>
                        <div className="text-royal-300 text-sm">Projects</div>
                      </div>
                      <div className="text-center p-4 glass-morphism rounded-xl border border-royal-600/30">
                        <div className="text-3xl font-bold text-gold-400 mb-1">3+</div>
                        <div className="text-royal-300 text-sm">Internships</div>
                      </div>
                      <div className="text-center p-4 glass-morphism rounded-xl border border-royal-600/30">
                        <div className="text-3xl font-bold text-gold-400 mb-1">10+</div>
                        <div className="text-royal-300 text-sm">Technologies</div>
                      </div>
                      <div className="text-center p-4 glass-morphism rounded-xl border border-royal-600/30">
                        <div className="text-3xl font-bold text-gold-400 mb-1">5+</div>
                        <div className="text-royal-300 text-sm">Certifications</div>
                      </div>
                    </div>

                    {/* Download Resume Button */}
                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://drive.google.com/file/d/1tIv3bGifkSlREWyHhUgXCe17BTqpyGt1/view?usp=drive_link"
                      className="block w-full px-6 py-4 gold-button text-primary text-center font-bold rounded-xl"
                    >
                      Download Resume
                    </motion.a>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-royal-500/20 rounded-full blur-3xl"></div>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-6 -right-6"
                >
                  <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center border border-gold-500/30 neon-glow">
                    <Code2 className="text-gold-400" size={24} />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-6 -left-6"
                >
                  <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center border border-royal-500/30 neon-glow">
                    <Brain className="text-royal-400" size={24} />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-center mb-12">
              <span className="gradient-text">Expertise Areas</span>
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -15, rotateY: 5 }}
                  className="glass-morphism p-6 rounded-2xl border border-royal-500/30 cursor-pointer card-3d group relative overflow-hidden"
                >
                  {/* Gradient Overlay on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <motion.div 
                    className="text-gold-400 mb-4 relative z-10"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {skill.icon}
                  </motion.div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-royal-100 mb-3 relative z-10">{skill.title}</h3>
                  
                  {/* Description */}
                  <p className="text-royal-300 relative z-10">{skill.description}</p>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gold-500/10 to-transparent rounded-bl-full"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
