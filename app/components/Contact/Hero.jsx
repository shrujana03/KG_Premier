// app/components/Contact/Hero.jsx
'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="pt-32 pb-12 bg-secondary-50 relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-secondary-600 mb-6">
            Have questions about our services or need support? We're here to help!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
