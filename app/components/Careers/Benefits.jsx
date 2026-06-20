'use client';

import { motion } from 'framer-motion';
import { FiDollarSign, FiHeart, FiTrendingUp } from 'react-icons/fi';

export default function Benefits() {
    const benefits = [
      { title: 'Competitive Compensation', text: 'Attractive base salary plus performance bonuses and commission structure.', icon: FiDollarSign },
      { title: 'Healthcare Benefits', text: 'Comprehensive medical, dental, and vision insurance for full-time employees.', icon: FiHeart },
      { title: 'Career Growth', text: 'Clear advancement paths and professional development opportunities.', icon: FiTrendingUp },
    ];
  
    return (
      <section className="py-20 bg-secondary-50">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const IconComponent = b.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 h-full border border-secondary-100 hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10 group relative overflow-hidden cursor-pointer transition-all duration-300"
                whileHover={{ y: -6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-6 relative rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 p-4 inline-block shadow-lg shadow-primary-500/30"
                >
                  <IconComponent className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-500 transition-colors duration-300">{b.title}</h3>
                <p className="text-secondary-600 relative z-10">{b.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    );
  }
  