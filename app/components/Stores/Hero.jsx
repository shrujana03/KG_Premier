'use client';

import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

export default function Hero() {
  const features = ['77 Locations', '9 States', 'Expert Service'];

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-primary-100 rounded-full blur-3xl opacity-50 animate-float-slow" />
      <div className="absolute top-1/3 -left-40 w-[360px] h-[360px] bg-orange-100 rounded-full blur-3xl opacity-50 animate-float-slower" />

      <div className="container-custom text-center max-w-4xl mx-auto relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-neutral-900"
        >
          Find a Store Near You
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-secondary-600 mb-8"
        >
          With 77 locations across 9 states, we're bringing trusted mobile services and community support closer to you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 text-sm md:text-base"
        >
          {features.map((feature, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-100 to-orange-100 text-primary-700 rounded-full font-semibold border border-primary-200 shadow-sm"
            >
              <FiCheck className="mr-2 w-4 h-4" />
              {feature}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

