'use client';

import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';

export default function Hero() {
    return (
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-primary-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute top-1/3 -left-40 w-[360px] h-[360px] bg-orange-100 rounded-full blur-3xl opacity-40" />
        
        <div className="container-custom text-center max-w-3xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-neutral-900"
          >
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-secondary-600 mb-10"
          >
            Build your career with KP Premier, where we value growth, innovation, and exceptional customer service.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            href="#openings"
            className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-gray-800 hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl text-lg px-8 py-4 focus:outline-none"
          >
            <FiBriefcase className="mr-2 w-5 h-5" />
            View Open Positions
          </motion.a>
        </div>
      </section>
    );
  }
  