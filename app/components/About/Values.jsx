'use client';

import { motion } from 'framer-motion';
import { FiHeart, FiShield, FiTrendingUp, FiUsers } from 'react-icons/fi';

export default function Values() {
    const items = [
      { title: 'Family', desc: 'We treat our customers and team members like family.', icon: FiHeart },
      { title: 'Integrity', desc: 'Honesty and transparency are at the core of everything we do.', icon: FiShield },
      { title: 'Growth', desc: 'We strive for continuous improvement and expansion.', icon: FiTrendingUp },
      { title: 'Community', desc: "We're dedicated to making a positive impact in the neighborhoods we serve.", icon: FiUsers },
    ];
  
    return (
      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              Our Core Values
            </motion.h2>
            <p className="text-xl text-secondary-600">The principles that guide everything we do at KG Premier.</p>
            <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 mt-6 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((it, idx) => {
              const IconComponent = it.icon;
              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-8 h-full border border-secondary-100 hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1.5 transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 p-4 inline-block mb-6 shadow-lg shadow-primary-500/30"
                  >
                    <IconComponent className="w-12 h-12 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4">{it.title}</h3>
                  <p className="text-secondary-600">{it.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  