'use client';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award, Trophy, CheckCircle, Star, Zap, Medal, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'experience' | 'certifications' | 'achievements'>('experience');

  const experiences = [
    {
      role: 'Cybersecurity Intern',
      company: 'Elevate Labs',
      duration: 'Nov2026',
      description:
        'Leading security initiatives, conducting vulnerability assessments, and implementing robust security protocols for enterprise applications.',
      skills: ['Network Security', 'Threat Analysis', 'Security Protocols', 'Penetration Testing'],
      achievements: [
        'Identified and mitigated 15+ security vulnerabilities',
        'Improved system security by 40%',
        'Conducted security audits for 5+ applications'
      ],
      current: false,
      icon: '🛡️',
      color: 'from-accent-blue to-accent-purple',
    },
    {
      role: 'Java & Industry Applications Intern',
      company: 'Path Creators',
      duration: 'Oct 2024',
      description:
        'Developed enterprise-grade Java applications, mastered Spring Boot framework, and implemented industry-standard design patterns.',
      skills: ['Java', 'OOP', 'Spring Boot', 'Microservices'],
      achievements: [
        'Built 3 full-stack applications',
        'Implemented RESTful APIs',
        'Mastered enterprise design patterns'
      ],
      current: false,
      icon: '☕',
      color: 'from-accent-purple to-accent-cyan',
    },
    {
      role: 'Web Technologies Intern',
      company: 'Niltech Edu',
      duration: 'Feb 2024',
      description:
        'Intensive training in modern web technologies, building responsive applications with cutting-edge frameworks.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'React'],
      achievements: [
        'Completed 10+ web projects',
        'Mastered responsive design',
        'Built full-stack applications'
      ],
      current: false,
      icon: '💻',
      color: 'from-accent-cyan to-success',
    },
  ];

  const certifications = [
    {
      title: 'Cybersecurity Analyst Job Simulation',
      issuer: 'Tata (Forage)',
      date: 'May 2026',
      credential: 'TCS-CYB-2026',
      color: 'from-accent-blue to-accent-purple',
    },
    {
      title: 'Data Visualisation: Empowering Business',
      issuer: 'Tata (Forage)',
      date: 'May 2025',
      credential: 'TCS-DV-2025',
      color: 'from-accent-purple to-accent-cyan',
    },
    {
      title: 'Introduction to Generative AI',
      issuer: 'Google Cloud Skills Boost',
      date: '2024',
      credential: 'GCP-AI-2024',
      color: 'from-accent-cyan to-success',
    },
    {
      title: 'Python Course for Beginners',
      issuer: 'Scaler',
      date: 'Aug 2024',
      credential: 'SCL-PY-2024',
      color: 'from-gold to-accent-blue',
    },
    {
      title: 'C Programming Fundamentals',
      issuer: 'NareshIT Technologies',
      date: 'Jun-Jul 2023',
      credential: 'NIT-C-2023',
      color: 'from-accent-blue to-gold',
    },
  ];

  const specialAchievements = [
    {
      title: 'National Cadet Corps (NCC)',
      organization: '1(T) Girls Bn NCC, Secunderabad',
      achievement: "Certificate 'A' - Grade B",
      date: 'Nov-Dec 2019',
      description: 'Successfully completed NCC training and attended ATC XI Pre-RDC Training Camp, demonstrating leadership, discipline, and commitment to national service.',
      icon: '🎖️',
      color: 'from-gold via-accent-blue to-accent-purple',
      highlights: [
        'Leadership & Discipline Training',
        'ATC XI Pre-RDC Training Camp',
        'Grade B Achievement',
        'National Service Contribution'
      ]
    },
    {
      title: 'Research Paper Presentation',
      organization: '5th ICCIASH International Conference',
      achievement: 'Paper Presented & Published',
      date: 'Jun 2024',
      description: 'Presented research paper on "A Decentralized and Privacy-Focused Chat Application Using Networking and Sockets" at St. Martin\'s Engineering College.',
      icon: '📄',
      color: 'from-accent-blue via-accent-purple to-accent-cyan',
      highlights: [
        'International Conference',
        'Blockchain & Privacy Research',
        'Technical Presentation',
        'Academic Publication'
      ]
    },
  ];

  return (
    <section id="experience" className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-96 h-96 bg-accent-purple rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent-cyan rounded-full blur-3xl"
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
            className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-full mb-6 border border-accent-purple/30"
          >
            <Trophy className="text-gold" size={20} />
            <span className="text-text-secondary font-semibold">Professional Journey</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Experience & Achievements</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Real-world experience, certifications, and special recognitions
          </p>
          <div className="accent-divider mx-auto mt-6"></div>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12 overflow-x-auto">
          <div className="glass-effect p-2 rounded-2xl border border-accent-blue/20 inline-flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('experience')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'experience'
                  ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Briefcase size={20} />
              Work Experience
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('certifications')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'certifications'
                  ? 'bg-gradient-to-r from-accent-purple to-accent-cyan text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Award size={20} />
              Certifications
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('achievements')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'achievements'
                  ? 'bg-gradient-to-r from-gold via-accent-purple to-accent-cyan text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Medal size={20} />
              Special Achievements
            </motion.button>
          </div>
        </div>

        {/* Experience Section */}
        {activeTab === 'experience' && (
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                {/* Timeline Line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-8 top-24 w-1 h-full bg-gradient-to-b from-accent-blue via-accent-purple to-transparent hidden md:block"></div>
                )}

                <motion.div
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="modern-card p-8 rounded-3xl"
                >
                  <div className="grid md:grid-cols-12 gap-6 items-start">
                    {/* Icon */}
                    <div className="md:col-span-2 flex justify-center">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 bg-gradient-to-br ${exp.color} rounded-2xl flex items-center justify-center text-4xl shadow-lg`}
                      >
                        {exp.icon}
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-10 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          {exp.current && (
                            <motion.span
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="inline-flex items-center gap-1 px-3 py-1 bg-success/20 text-success text-xs font-bold rounded-full border border-success/30 mb-2"
                            >
                              <Zap size={12} />
                              Currently Working
                            </motion.span>
                          )}
                          <h3 className="text-3xl font-bold bg-gradient-to-r from-text-primary to-accent-blue bg-clip-text text-transparent">
                            {exp.role}
                          </h3>
                          <p className="text-xl text-accent-purple flex items-center gap-2 mt-1">
                            <Briefcase size={18} />
                            {exp.company}
                          </p>
                        </div>
                        <div className="glass-effect px-4 py-2 rounded-xl border border-accent-blue/20">
                          <div className="flex items-center gap-2 text-text-secondary">
                            <Calendar size={16} />
                            <span className="font-medium">{exp.duration}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-text-muted leading-relaxed">{exp.description}</p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-accent-cyan flex items-center gap-2">
                          <Star size={16} />
                          Key Achievements
                        </p>
                        {exp.achievements.map((achievement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-start gap-2 text-text-secondary"
                          >
                            <CheckCircle size={16} className="text-success mt-1 flex-shrink-0" />
                            <span className="text-sm">{achievement}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.skills.map((skill, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.05 }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="px-3 py-1 glass-effect rounded-lg text-sm text-text-secondary border border-accent-purple/20 hover:border-accent-purple/50 transition-all"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Certifications Section */}
        {activeTab === 'certifications' && (
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="group modern-card p-6 rounded-2xl relative overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <Award className="text-white" size={28} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:gradient-text transition-all">
                        {cert.title}
                      </h3>
                      <p className="text-accent-blue font-medium mb-1">{cert.issuer}</p>
                      <p className="text-text-muted text-sm mb-3">{cert.date}</p>
                      <div className="glass-effect px-3 py-1 rounded-lg inline-block border border-accent-blue/20">
                        <span className="text-xs text-text-secondary font-mono">{cert.credential}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cert.color} opacity-5 rounded-bl-full`}></div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Special Achievements Section (NEW - NCC) */}
        {activeTab === 'achievements' && (
          <div className="space-y-8">
            {specialAchievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="modern-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
              >
                {/* Animated Gradient Background */}
                <motion.div
                  animate={{
                    opacity: [0.05, 0.15, 0.05],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.color}`}
                ></motion.div>

                <div className="relative z-10 grid md:grid-cols-12 gap-8 items-start">
                  {/* Icon Section */}
                  <div className="md:col-span-3 flex justify-center">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      className={`w-32 h-32 bg-gradient-to-br ${achievement.color} rounded-3xl flex items-center justify-center text-6xl shadow-2xl`}
                    >
                      {achievement.icon}
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="md:col-span-9 space-y-4">
                    <div>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-full mb-4 border border-gold/30"
                      >
                        <Medal className="text-gold" size={18} />
                        <span className="text-gold font-semibold text-sm">Special Recognition</span>
                      </motion.div>

                      <h3 className="text-4xl font-bold mb-2">
                        <span className="bg-gradient-to-r from-gold via-accent-blue to-accent-purple bg-clip-text text-transparent">
                          {achievement.title}
                        </span>
                      </h3>
                      <p className="text-2xl text-accent-blue font-semibold mb-2">{achievement.achievement}</p>
                      <p className="text-lg text-text-secondary mb-1">{achievement.organization}</p>
                      <div className="flex items-center gap-2 text-text-muted">
                        <Calendar size={16} />
                        <span>{achievement.date}</span>
                      </div>
                    </div>

                    <p className="text-text-muted leading-relaxed text-lg">
                      {achievement.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid md:grid-cols-2 gap-3 pt-4">
                      {achievement.highlights.map((highlight, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-center gap-2 glass-effect p-3 rounded-xl border border-gold/20"
                        >
                          <CheckCircle size={18} className="text-gold flex-shrink-0" />
                          <span className="text-text-secondary font-medium">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-gold/10 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent-blue/10 to-transparent rounded-tr-full"></div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
