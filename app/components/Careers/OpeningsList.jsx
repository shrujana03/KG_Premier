'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMapPin,
  FiClock,
  FiExternalLink,
  FiMail,
  FiDollarSign,
  FiTrendingUp,
  FiUsers,
  FiCheckCircle,
  FiBriefcase,
} from 'react-icons/fi';

export default function OpeningsList({ jobs }) {
  const [revealed, setRevealed] = useState(false);
  const [selectedState, setSelectedState] = useState('all');
  const states = ['all', ...new Set(jobs.map((j) => j.state).filter(Boolean))].sort();
  const filtered = selectedState === 'all' ? jobs : jobs.filter((j) => j.state === selectedState);

  if (!revealed) {
    return (
      <div className="max-w-3xl mx-auto mt-12 text-center">
        <button onClick={() => setRevealed(true)} className="btn-primary text-lg">
          <FiBriefcase className="w-5 h-5" />
          View Open Positions
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12">
      {jobs.length > 0 ? (
        <>
          {states.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {states.map((state) => (
                <button
                  key={state}
                  onClick={() => setSelectedState(state)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors focus:outline-none ${
                    selectedState === state
                      ? 'bg-primary-500 text-white'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {state === 'all' ? 'All States' : state}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-3">
            {filtered.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx, 10) * 0.04 }}
                className="bg-white rounded-xl shadow-sm border border-secondary-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <h3 className="font-bold">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-secondary-600 text-sm mt-1">
                    <span className="flex items-center">
                      <FiMapPin className="h-4 w-4 text-primary-500 mr-1.5" />
                      {job.city}, {job.state}
                    </span>
                    {job.type && (
                      <span className="flex items-center">
                        <FiClock className="h-4 w-4 text-primary-500 mr-1.5" />
                        {job.type}
                      </span>
                    )}
                  </div>
                </div>
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm !px-5 !py-2.5 shrink-0"
                >
                  Apply
                  <FiExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-secondary-900 p-8 sm:p-10 text-white"
        >
          <h3 className="text-3xl sm:text-4xl font-black mb-2">
            WE ARE <span className="text-primary-500">HIRING!</span>
          </h3>
          <p className="text-secondary-300 mb-8">
            Join our team and grow with us — no experience? No problem, we&apos;ll train you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="flex items-start gap-3">
              <FiDollarSign className="w-6 h-6 text-primary-500 flex-shrink-0" />
              <div>
                <div className="font-bold">Competitive Pay</div>
                <div className="text-secondary-400 text-sm">Earn what you deserve</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiTrendingUp className="w-6 h-6 text-primary-500 flex-shrink-0" />
              <div>
                <div className="font-bold">Paid Training</div>
                <div className="text-secondary-400 text-sm">We invest in your success</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiUsers className="w-6 h-6 text-primary-500 flex-shrink-0" />
              <div>
                <div className="font-bold">Supportive Team</div>
                <div className="text-secondary-400 text-sm">Work hard, have fun</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-300 mb-8">
            <span className="flex items-center">
              <FiCheckCircle className="w-4 h-4 text-primary-500 mr-1.5" />
              No experience needed
            </span>
            <span className="flex items-center">
              <FiMapPin className="w-4 h-4 text-primary-500 mr-1.5" />
              Multiple locations
            </span>
          </div>

          <a
            href="https://kgpremier.bamboohr.com/careers/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg"
          >
            Apply Today
            <FiExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      )}

      <p className="text-secondary-600 text-center pt-8">
        Don&apos;t see the perfect role? Send your resume to{' '}
        <a
          href="mailto:cameron@kgpremier.com"
          className="text-primary-500 hover:underline inline-flex items-center focus:outline-none"
        >
          <FiMail className="w-4 h-4 mr-1" />
          cameron@kgpremier.com
        </a>
      </p>
    </div>
  );
}
