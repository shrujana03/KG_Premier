'use client';

import { motion } from 'framer-motion';
import { FiPhone } from 'react-icons/fi';
import { managers } from '../../data/managers';
import { stores } from '../../data/stores';

function telHref(phone) {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export default function TeamGrid() {
  return (
    <section className="py-8 pb-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {managers.map((manager, idx) => {
            const firstName = manager.name.split(' ')[0];
            const managedStores = stores.filter((s) => s.managerEmail === manager.email);
            const states = [...new Set(managedStores.map((s) => s.state))].sort();

            return (
              <motion.div
                key={manager.email}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx, 10) * 0.04 }}
                className="bg-white rounded-xl border border-secondary-200 p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center overflow-hidden">
                  {manager.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={manager.image} alt={firstName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-black text-primary-600">{firstName.charAt(0)}</span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-secondary-900">{firstName}</h3>
                <p className="text-secondary-500 text-sm mb-3">Regional Manager</p>

                {managedStores.length > 0 && (
                  <p className="text-secondary-600 text-sm mb-3">
                    {managedStores.length} store{managedStores.length !== 1 ? 's' : ''} &middot; {states.join(', ')}
                  </p>
                )}

                {manager.phone && (
                  <a
                    href={telHref(manager.phone)}
                    className="inline-flex items-center justify-center gap-1.5 text-primary-600 font-semibold text-sm hover:underline focus:outline-none"
                  >
                    <FiPhone className="w-4 h-4" />
                    {manager.phone}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
