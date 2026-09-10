'use client';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Zap, Rocket, Brain, Shield, Code2 } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: 'AI Chatbot for Customer Support (RAG)',
      description:
        'Building an advanced AI-powered customer support chatbot using Retrieval-Augmented Generation (RAG) for context-aware responses. Implements vector databases and LLMs for intelligent query handling.',
      tech: ['Python', 'LangChain', 'OpenAI', 'Vector DB', 'FastAPI'],
      status: 'In Progress',
      gradient: 'from-accent-blue via-accent-purple to-accent-cyan',
      icon: <Brain size={40} />,
      stats: { accuracy: '95%', speed: '2s' },
    },
    {
      title: 'AI Automated Resume Screener',
      description:
        'NLP pipeline using tokenization, TF-IDF vectorization, and cosine similarity to automatically rank resumes against job descriptions with modular scoring architecture.',
      tech: ['Python', 'NLP', 'Scikit-learn', 'NLTK'],
      github: 'https://github.com/codebyasad-asd',
      gradient: 'from-accent-purple via-accent-cyan to-accent-blue',
      icon: <Zap size={40} />,
      stats: { processed: '1000+', accuracy: '92%' },
    },
    {
      title: 'Hand Gesture Controller',
      description:
        'Real-time computer vision system mapping hand landmarks to system-level actions like mouse control and volume adjustment using MediaPipe and OpenCV.',
      tech: ['Python', 'OpenCV', 'MediaPipe'],
      github: 'https://github.com/codebyasad-asd',
      gradient: 'from-accent-cyan via-success to-accent-blue',
      icon: <Rocket size={40} />,
      stats: { fps: '60', latency: '<50ms' },
    },
    {
      title: 'Real-Time Vehicle Detection & Counting',
      description:
        'ML-based pipeline to classify and count vehicles in real-time using size, shape, and color features for smart traffic monitoring applications.',
      tech: ['Python', 'OpenCV', 'Machine Learning', 'YOLO'],
      github: 'https://github.com/codebyasad-asd',
      gradient: 'from-gold via-accent-purple to-accent-blue',
      icon: <Shield size={40} />,
      stats: { detection: '98%', speed: 'Real-time' },
    },
    {
      title: 'Decentralized Privacy Chat Application',
      description:
        'Secure peer-to-peer chat application using networking sockets with end-to-end encryption. Presented at 5th ICCIASH International Conference.',
      tech: ['Python', 'Sockets', 'Cryptography', 'Networking'],
      github: 'https://github.com/codebyasad-asd',
      gradient: 'from-accent-blue via-gold to-accent-purple',
      icon: <Shield size={40} />,
      stats: { users: '500+', encryption: 'AES-256' },
    },
    {
      title: 'Full-Stack Web Application',
      description:
        'Complete full-stack application with separate frontend and backend modules, connecting JavaScript client to Node.js server with REST APIs.',
      tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React'],
      github: 'https://github.com/codebyasad-asd',
      gradient: 'from-success via-accent-cyan to-accent-blue',
      icon: <Code2 size={40} />,
      stats: { endpoints: '20+', uptime: '99.9%' },
    },
  ];

  return (
    <section id="projects" className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 -left-20 w-96 h-96 bg-accent-blue rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-accent-purple rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-full mb-6 border border-accent-blue/30"
          >
            <Sparkles className="text-gold" size={20} />
            <span className="text-text-secondary font-semibold">Featured Work</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Projects That Matter</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Innovative solutions built with cutting-edge technologies
          </p>
          <div className="accent-divider mx-auto mt-6"></div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              {/* Glow Effect on Hover */}
              <motion.div
                className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
              ></motion.div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative modern-card p-6 rounded-2xl h-full flex flex-col"
              >
                {/* Icon & Status */}
                <div className="flex justify-between items-start mb-4">
                  <motion.div
                    animate={{
                      rotate: hoveredIndex === index ? 360 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg`}
                  >
                    {project.icon}
                  </motion.div>
                  
                  {project.status && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="px-3 py-1 bg-success/20 text-success text-xs font-semibold rounded-full border border-success/30"
                    >
                      {project.status}
                    </motion.span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:gradient-text transition-all">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted mb-4 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Stats */}
                {project.stats && (
                  <div className="flex gap-4 mb-4">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key} className="glass-effect px-3 py-2 rounded-lg border border-accent-blue/20 flex-1 text-center">
                        <div className="text-accent-blue font-bold text-sm">{value}</div>
                        <div className="text-text-muted text-xs capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="px-3 py-1 glass-effect rounded-lg text-sm text-text-secondary border border-accent-purple/20 hover:border-accent-purple/50 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-accent-blue/10">
                  {project.github && (
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 glass-effect rounded-lg border border-accent-blue/30 text-text-secondary hover:text-accent-blue transition-all flex items-center justify-center gap-2 group"
                    >
                      <Github size={18} />
                      <span className="text-sm font-medium">Code</span>
                    </motion.a>
                  )}
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="#contact"
                    className="flex-1 px-4 py-2 btn-primary text-white rounded-lg flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Details</span>
                  </motion.a>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-5 rounded-bl-full`}></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-text-muted mb-6">Want to see more of my work?</p>
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://github.com/codebyasad-asd"
            target="_blank"
            className="inline-flex items-center gap-2 px-8 py-4 btn-primary text-white font-semibold rounded-xl"
          >
            <Github size={20} />
            View All on GitHub
            <ExternalLink size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}