'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageSquare, User, Sparkles, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate sending (replace with EmailJS later)
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'asadmohd0980@gmail.com',
      href: 'mailto:asadmohd0980@gmail.com',
      gradient: 'from-accent-blue to-accent-purple',
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 7093898654',
      href: 'tel:+917093898654',
      gradient: 'from-accent-purple to-accent-cyan',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Hyderabad, India',
      href: '#',
      gradient: 'from-accent-cyan to-success',
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      href: 'https://github.com/codebyasad-asd',
      gradient: 'from-accent-blue to-accent-purple',
      count: '6+ Repos',
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mohd-asad-a19a6828b/',
      gradient: 'from-accent-purple to-accent-cyan',
      count: '500+ Connections',
    },
  ];

  return (
    <section id="contact" className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-purple rounded-full blur-3xl"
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
            <MessageSquare className="text-gold" size={20} />
            <span className="text-text-secondary font-semibold">Let's Connect</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's create something amazing together!
          </p>
          <div className="accent-divider mx-auto mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Intro Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="modern-card p-8 rounded-3xl"
            >
              <h3 className="text-3xl font-bold text-text-primary mb-4">
                Let's Work <span className="gradient-text">Together!</span>
              </h3>
              <p className="text-text-muted leading-relaxed mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
                Whether you need a developer, consultant, or collaborator, I'm here to help!
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-effect p-4 rounded-xl border border-accent-blue/20 text-center">
                  <div className="text-2xl font-bold text-accent-blue mb-1">24h</div>
                  <div className="text-xs text-text-muted">Response Time</div>
                </div>
                <div className="glass-effect p-4 rounded-xl border border-accent-purple/20 text-center">
                  <div className="text-2xl font-bold text-accent-purple mb-1">100%</div>
                  <div className="text-xs text-text-muted">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="flex items-center gap-4 modern-card p-5 rounded-2xl group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center text-white shadow-lg flex-shrink-0`}
                  >
                    {info.icon}
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-sm text-text-muted">{info.label}</p>
                    <p className="text-text-primary font-semibold group-hover:gradient-text transition-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-text-primary mb-4">Connect on Social</h4>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="modern-card p-5 rounded-2xl text-center group"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-12 h-12 bg-gradient-to-br ${social.gradient} rounded-xl flex items-center justify-center text-white shadow-lg mx-auto mb-3`}
                    >
                      {social.icon}
                    </motion.div>
                    <p className="font-semibold text-text-primary mb-1 group-hover:gradient-text transition-all">
                      {social.label}
                    </p>
                    <p className="text-xs text-text-muted">{social.count}</p>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <motion.div
              whileHover={{ y: -5 }}
              className="modern-card p-8 md:p-10 rounded-3xl relative overflow-hidden"
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-accent-blue/20 to-transparent rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent-purple/20 to-transparent rounded-tr-full"></div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Name Field */}
                <div>
                  <label className="block text-text-primary font-semibold mb-2 flex items-center gap-2" htmlFor="name">
                    <User size={18} className="text-accent-blue" />
                    Your Name
                  </label>
                  <motion.div
                    animate={{
                      borderColor: focusedField === 'name' ? 'rgba(79, 70, 229, 0.5)' : 'rgba(79, 70, 229, 0.2)',
                    }}
                    className="relative"
                  >
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-5 py-4 glass-effect border border-accent-blue/20 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-blue/50 transition-all"
                      placeholder="John Doe"
                    />
                    {focusedField === 'name' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-text-primary font-semibold mb-2 flex items-center gap-2" htmlFor="email">
                    <Mail size={18} className="text-accent-purple" />
                    Email Address
                  </label>
                  <motion.div
                    animate={{
                      borderColor: focusedField === 'email' ? 'rgba(124, 58, 237, 0.5)' : 'rgba(124, 58, 237, 0.2)',
                    }}
                    className="relative"
                  >
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-5 py-4 glass-effect border border-accent-purple/20 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-purple/50 transition-all"
                      placeholder="john@example.com"
                    />
                    {focusedField === 'email' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-text-primary font-semibold mb-2 flex items-center gap-2" htmlFor="message">
                    <MessageSquare size={18} className="text-accent-cyan" />
                    Your Message
                  </label>
                  <motion.div
                    animate={{
                      borderColor: focusedField === 'message' ? 'rgba(6, 182, 212, 0.5)' : 'rgba(6, 182, 212, 0.2)',
                    }}
                    className="relative"
                  >
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-5 py-4 glass-effect border border-accent-cyan/20 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan/50 transition-all resize-none"
                      placeholder="Tell me about your project..."
                    />
                    {focusedField === 'message' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent-cyan to-success rounded-full"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full px-8 py-5 btn-primary text-white font-bold rounded-xl flex items-center justify-center gap-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {status === 'sending' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles size={24} />
                      </motion.div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Send size={24} />
                      </motion.div>
                    </>
                  )}
                </motion.button>

                {/* Success Message */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="glass-effect p-5 rounded-xl border border-success/30 bg-success/10"
                  >
                    <div className="flex items-center gap-3 text-success">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <CheckCircle size={24} />
                      </motion.div>
                      <div>
                        <p className="font-bold">Message sent successfully! 🎉</p>
                        <p className="text-sm text-text-muted">I'll get back to you within 24 hours.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Privacy Note */}
                <p className="text-center text-text-muted text-sm">
                  🔒 Your information is safe and will never be shared with third parties.
                </p>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}