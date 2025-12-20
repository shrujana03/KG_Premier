// components/About/Leadership.jsx
'use client';

import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';

export default function Leadership() {
    const leaders = [
      { name: 'Raunaq Parikh', title: 'CEO & Founder', img: 'https://i.postimg.cc/GhQQV5J2/RON.jpg' },
      { name: 'Andrew Ruscher', title: 'COO', img: 'https://i.postimg.cc/m2Rjds9J/Andrew.jpg' },
      { name: 'Bhumika Parikh', title: 'Director of Human Resources', img: 'https://i.ibb.co/JWFYvxCp/IMG-6506.jpg' },
      { name: 'Umang Patel', title: 'Director of Finances', img: 'https://i.postimg.cc/jdsdWtzD/umang.png' },
      { name: 'Pedro Acosta', title: 'Regional Manager', img: 'https://i.postimg.cc/8574T2Cc/pedro.png' },
      { name: 'Esmeralda Hernandez', title: 'Regional Manager', img: 'https://i.postimg.cc/tC2MY090/photo-5064481313976855660-c.jpg' },
      { name: 'Brett Dunhoft', title: 'Regional Manager', img: 'https://i.postimg.cc/Y0wWTZGJ/brett.png' },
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
              Our Leadership Team
            </motion.h2>
            <p className="text-xl text-secondary-600">Meet the passionate people who drive our mission forward.</p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((l, idx) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative w-full h-64 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                  <img
                    src={l.img}
                    alt={l.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden absolute inset-0 items-center justify-center bg-gradient-to-br from-primary-200 to-primary-300">
                    <FiUser className="w-24 h-24 text-primary-500 opacity-50" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{l.name}</h3>
                  <p className="text-primary-500 font-medium">{l.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  