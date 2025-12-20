'use client';

import { motion } from 'framer-motion';
import { FiCheck, FiExternalLink, FiMail } from 'react-icons/fi';

export default function Openings() {
    const jobs = ['Store Managers', 'Sales Associates', 'District Managers', 'Support Staff'];
  
    return (
      <section id="openings" className="py-20 bg-white">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Join Our Growing Team
          </motion.h2>
          <p className="text-xl text-secondary-600 mb-6">
            We're always looking for talented individuals to join our team across our 80+ locations. Explore our current opportunities and find your perfect role.
          </p>
          <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto"></div>
  
          <div className="max-w-2xl mx-auto text-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg border border-secondary-100 p-8 mb-8"
            >
              <h3 className="text-2xl font-bold mb-4">Current Opportunities</h3>
              <p className="text-secondary-600 mb-6">We have multiple positions available across various locations, including:</p>
              <ul className="text-left mb-8 space-y-3">
                {jobs.map((job, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center"
                  >
                    <FiCheck className="h-5 w-5 text-primary-500 flex-shrink-0 mr-3" />
                    <span>{job}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.indeed.com/cmp/KP-Premier"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-gray-800 hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl px-8 py-4 text-lg w-full md:w-auto mb-4 focus:outline-none"
              >
                <span className="mr-2">View All Positions & Apply</span>
                <FiExternalLink className="w-5 h-5" />
              </motion.a>
              <p className="text-secondary-600 mt-4">
                Don't see the perfect role? Send your resume to{' '}
                <a href="mailto:info@kpremier.us" className="text-primary-500 hover:underline inline-flex items-center focus:outline-none">
                  <FiMail className="w-4 h-4 mr-1" />
                  info@kpremier.us
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }
  