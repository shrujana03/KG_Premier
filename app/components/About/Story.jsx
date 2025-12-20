// components/About/Story.jsx
'use client';

import { motion } from 'framer-motion';
import { FiCalendar, FiAward, FiMap } from 'react-icons/fi';

export default function Story() {
    const stats = [
      { icon: FiCalendar, value: '10+', label: 'Years in Business' },
      { icon: FiAward, value: '#1', label: 'Regional Dealer' },
      { icon: FiMap, value: '5', label: 'States & Growing' },
    ];

    return (
      <section className="pt-32 pb-20 bg-secondary-50 relative overflow-hidden">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h1>
            <p className="text-xl text-secondary-600 mb-10">
              KP Premier was established in 2017 with the vision of creating a sustainable business that prioritizes both cutting-edge technology and community engagement.
              We believe in the power of connectivity to bring people together and foster collective growth. Our roots are grounded in core values of family, integrity,
              growth, and community engagement, which guide us in everything we do.
            </p>
          </motion.div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-block rounded-full bg-primary-100 p-4 mb-4 group-hover:bg-primary-200 transition-colors"
                  >
                    <IconComponent className="w-10 h-10 text-primary-500" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                  <p className="text-secondary-600">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  