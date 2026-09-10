'use client';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, Star, BookOpen, TrendingUp, Sparkles, Check } from 'lucide-react';
import { useState } from 'react';

export default function Education() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const education = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: "St. Martin's Engineering College, Hyderabad",
      duration: '2023 - 2027',
      cgpa: '7.5',
      maxCgpa: '10.0',
      percentage: 75,
      icon: <GraduationCap size={48} />,
      color: 'from-accent-blue via-accent-purple to-accent-cyan',
      type: 'current',
      achievements: [
        'Top 15% of Class',
        'AI/ML Specialization',
        'Active Research Participant',
        'Technical Project Lead'
      ],
      subjects: ['Data Structures', 'Algorithms', 'Machine Learning', 'Web Development', 'Cybersecurity'],
      emoji: '🎓',
    },
    {
      degree: 'Intermediate (Class XII)',
      institution: 'Board of Intermediate Education',
      duration: '2021 - 2023',
      cgpa: '80',
      maxCgpa: '100',
      percentage: 80,
      icon: <BookOpen size={48} />,
      color: 'from-accent-purple via-accent-cyan to-success',
      type: 'completed',
      achievements: [
        'Mathematics Excellence',
        'Science Stream',
        'Academic Honors',
        'Merit Certificate'
      ],
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      emoji: '📚',
    },
    {
      degree: 'Secondary School (Class X)',
      institution: 'Nagarjuna High School',
      duration: '2020 - 2021',
      cgpa: '9.2',
      maxCgpa: '10.0',
      percentage: 92,
      icon: <Trophy size={48} />,
      color: 'from-gold via-accent-blue to-accent-purple',
      type: 'completed',
      achievements: [
        'Outstanding Performance',
        'All-Rounder Award',
        'Academic Excellence',
        'School Topper Recognition'
      ],
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      emoji: '🏆',
    },
  ];

  const stats = [
    { label: 'Overall CGPA', value: '8.2+', icon: <TrendingUp size={24} />, color: 'from-accent-blue to-accent-purple' },
    { label: 'Academic Years', value: '3+', icon: <GraduationCap size={24} />, color: 'from-accent-purple to-accent-cyan' },
    { label: 'Achievements', value: '12+', icon: <Trophy size={24} />, color: 'from-accent-cyan to-success' },
    { label: 'Excellence', value: '100%', icon: <Star size={24} />, color: 'from-gold to-accent-blue' },
  ];

  return (
    <section id="education" className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary"></div>
        
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-96 h-96 bg-accent-blue rounded-full blur-3xl"
        ></motion.div>
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent-purple rounded-full blur-3xl"
        ></motion.div>

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold rounded-full blur-3xl"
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
            <span className="text-text-secondary font-semibold">Academic Journey</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Educational Excellence</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            A track record of consistent academic achievement and continuous learning
          </p>
          <div className="accent-divider mx-auto mt-6"></div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="modern-card p-6 rounded-2xl text-center relative overflow-hidden group"
            >
              {/* Gradient Background on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              ></motion.div>

              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mx-auto mb-3 shadow-lg`}
              >
                {stat.icon}
              </motion.div>
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative"
            >
              {/* Timeline Line */}
              {index !== education.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                  className="absolute left-8 md:left-12 top-32 w-1 bg-gradient-to-b from-accent-blue via-accent-purple to-transparent hidden md:block"
                ></motion.div>
              )}

              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="modern-card p-6 md:p-8 rounded-3xl relative overflow-hidden group"
              >
                {/* Animated Gradient Background */}
                <motion.div
                  animate={{
                    opacity: hoveredIndex === index ? 0.15 : 0.05,
                  }}
                  className={`absolute inset-0 bg-gradient-to-br ${edu.color}`}
                ></motion.div>

                <div className="relative z-10 grid md:grid-cols-12 gap-8 items-start">
                  {/* Left: Icon & Badge */}
                  <div className="md:col-span-3 flex flex-col items-center text-center">
                    <motion.div
                      animate={{
                        rotate: hoveredIndex === index ? 360 : 0,
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.6 }}
                      className={`w-24 h-24 bg-gradient-to-br ${edu.color} rounded-3xl flex items-center justify-center text-white shadow-2xl mb-4 text-5xl`}
                    >
                      {edu.emoji}
                    </motion.div>

                    {/* CGPA Badge */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="modern-card p-5 rounded-2xl border border-accent-blue/30 w-full"
                    >
                      <div className="text-4xl font-bold gradient-text mb-1">
                        {edu.cgpa}
                      </div>
                      <div className="text-text-muted text-sm mb-2">out of {edu.maxCgpa}</div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-bg-card rounded-full h-2 mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${edu.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                          className={`h-2 bg-gradient-to-r ${edu.color} rounded-full`}
                        ></motion.div>
                      </div>
                      <div className="text-xs text-text-muted">{edu.percentage}%</div>
                    </motion.div>

                    {/* Status Badge */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + index * 0.2 }}
                      className={`mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
                        edu.type === 'current'
                          ? 'bg-success/20 text-success border border-success/30'
                          : 'bg-accent-blue/20 text-accent-blue border border-accent-blue/30'
                      }`}
                    >
                      {edu.type === 'current' ? '📚 Pursuing' : '✅ Completed'}
                    </motion.div>
                  </div>

                  {/* Right: Content */}
                  <div className="md:col-span-9 space-y-6">
                    {/* Header */}
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-3">
                        <span className="bg-gradient-to-r from-text-primary via-accent-blue to-accent-purple bg-clip-text text-transparent">
                          {edu.degree}
                        </span>
                      </h3>
                      <p className="text-xl text-accent-blue font-semibold flex items-center gap-2 mb-2">
                        <GraduationCap size={22} />
                        {edu.institution}
                      </p>
                      <p className="text-text-muted flex items-center gap-2">
                        <Award size={18} />
                        {edu.duration}
                      </p>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="text-lg font-bold text-accent-cyan mb-3 flex items-center gap-2">
                        <Star size={20} className="text-gold" />
                        Key Achievements
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {edu.achievements.map((achievement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            whileHover={{ x: 5 }}
                            className="flex items-start gap-2 glass-effect p-3 rounded-xl border border-accent-purple/20 hover:border-accent-purple/40 transition-all"
                          >
                            <Check size={18} className="text-success mt-0.5 flex-shrink-0" />
                            <span className="text-text-secondary text-sm font-medium">{achievement}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Subjects */}
                    <div>
                      <h4 className="text-lg font-bold text-accent-purple mb-3 flex items-center gap-2">
                        <BookOpen size={20} />
                        Core Subjects
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {edu.subjects.map((subject, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + i * 0.05 }}
                            whileHover={{ 
                              scale: 1.1, 
                              y: -5,
                              backgroundColor: 'rgba(79, 70, 229, 0.2)',
                            }}
                            className="px-4 py-2 glass-effect rounded-xl border border-accent-blue/30 text-text-secondary font-medium cursor-pointer"
                          >
                            {subject}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Corners */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${edu.color} opacity-5 rounded-bl-full`}></div>
                <div className={`absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr ${edu.color} opacity-5 rounded-tr-full`}></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="modern-card p-8 md:p-10 rounded-3xl relative overflow-hidden">
            {/* Background */}
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan opacity-10"
              style={{ backgroundSize: '200% 200%' }}
            ></motion.div>

            <div className="relative z-10 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 bg-gradient-to-br from-gold to-accent-blue rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-2xl"
              >
                🎯
              </motion.div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">Committed to Excellence</span>
              </h3>
              <p className="text-text-muted text-lg max-w-3xl mx-auto leading-relaxed">
                My academic journey reflects a strong foundation in computer science, 
                coupled with hands-on experience in cutting-edge technologies. 
                I believe in continuous learning and staying ahead of industry trends.
              </p>

              {/* Quick Links */}
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <motion.a
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="px-6 py-3 btn-primary text-white font-semibold rounded-xl flex items-center gap-2"
                >
                  <Trophy size={20} />
                  View My Projects
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#experience"
                  className="px-6 py-3 btn-secondary text-accent-blue font-semibold rounded-xl flex items-center gap-2"
                >
                  <Sparkles size={20} />
                  See Achievements
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}