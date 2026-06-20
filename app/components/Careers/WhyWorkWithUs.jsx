'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp, FiHeart, FiBookOpen } from 'react-icons/fi';

export default function WhyWorkWithUs() {
    const items = [
      { title: 'Growth Opportunities', text: 'With 77 locations and continued expansion, there are abundant opportunities for advancement.', icon: FiTrendingUp },
      { title: 'Supportive Culture', text: "We foster a family-like atmosphere where team members feel valued and supported.", icon: FiHeart },
      { title: 'Industry Leading Training', text: "Receive comprehensive training to help you succeed in your role and advance your career.", icon: FiBookOpen },
    ];
  
    return (
      <section className="py-20 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-200 to-orange-100 rounded-[2.5rem] blur-2xl opacity-60 -z-10" />
            <img src="/group.jpeg" alt="KG Premier Team" className="w-full h-auto object-cover rounded-[32px] shadow-2xl" />
          </motion.div>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Why Work With Us?
            </motion.h2>
            <p className="text-lg text-secondary-600 mb-8">
              At KG Premier, we believe our team members are our greatest asset. We're committed to creating a positive, supportive work environment where you can grow professionally while making a difference in the communities we serve.
            </p>
            <div className="space-y-6">
              {items.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex group"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="rounded-full bg-gradient-to-br from-primary-400 to-primary-600 p-2 shadow-md shadow-primary-500/30">
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                      <p className="text-secondary-600">{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }
  