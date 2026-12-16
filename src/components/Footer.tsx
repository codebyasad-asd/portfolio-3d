'use client';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-secondary border-opacity-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-tertiary flex items-center justify-center gap-2">
            Designed & Built with ASAD <Heart size={16} className="text-secondary" /> by{'MOHD ASAD '}
            <span className="text-secondary font-semibold">Mohd Asad</span>
          </p>
          <p className="text-tertiary text-sm mt-2">© 2024 All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
