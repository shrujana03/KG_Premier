'use client';

import { motion } from 'framer-motion';
import { FiPhone, FiSmartphone, FiShield, FiUsers } from 'react-icons/fi';

export default function StoreFeatures() {
  const features = [
    {
      icon: FiPhone,
      title: 'Expert Support',
      description: 'Our knowledgeable team is ready to help you find the perfect mobile solution.',
    },
    {
      icon: FiSmartphone,
      title: 'Latest Devices',
      description: 'Browse and purchase the newest smartphones and accessories from top brands.',
    },
    {
      icon: FiShield,
      title: 'Authorized Dealer',
      description: 'Official Boost Mobile partner with authentic products and reliable service.',
    },
    {
      icon: FiUsers,
      title: 'Community Focused',
      description: 'Supporting local communities with jobs and exceptional customer service.',
    },
  ];

  return (
    <section className="py-20 bg-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Visit Our Stores?</h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Every KP Premier location is committed to providing you with exceptional service and the best mobile solutions.
          </p>
          <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-secondary-100 hover:shadow-xl transition-all text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 text-primary-600 group-hover:bg-primary-200 transition-colors"
                >
                  <IconComponent className="w-8 h-8" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-secondary-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

