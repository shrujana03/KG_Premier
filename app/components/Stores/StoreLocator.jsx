'use client';

import { useState } from 'react';
import { FiMapPin, FiPhone } from 'react-icons/fi';
import { stores } from '../../data/stores';

function telHref(phone) {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export default function StoreLocator() {
  const [selectedState, setSelectedState] = useState('all');

  const states = ['all', ...new Set(stores.map((store) => store.state))].sort();

  const filteredStores = selectedState === 'all'
    ? stores
    : stores.filter((store) => store.state === selectedState);

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Filter */}
        <div className="mb-12">
          <label htmlFor="state-filter" className="block text-lg font-semibold mb-4 text-center">
            Filter by State
          </label>
          <div className="flex flex-wrap justify-center gap-3">
            {states.map((state) => (
              <button
                key={state}
                onClick={() => setSelectedState(state)}
                className={`px-6 py-2 rounded-full font-semibold transition-all focus:outline-none ${
                  selectedState === state
                    ? 'bg-gradient-to-r from-primary-400 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                }`}
              >
                {state === 'all' ? 'All States' : state}
              </button>
            ))}
          </div>
        </div>

        {/* Store List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <div
              key={store.id}
              className="bg-white rounded-xl shadow-lg border border-secondary-100 p-6 hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1 transition-all"
            >
              <h3 className="text-xl font-bold mb-3 text-gradient-primary">
                KG Premier &ndash; {store.city}
              </h3>

              <div className="space-y-3 text-secondary-600">
                <div className="flex items-start">
                  <FiMapPin className="mr-3 flex-shrink-0 mt-1 w-5 h-5 text-primary-500" />
                  <p className="text-sm">
                    {store.address}, {store.city}, {store.state} {store.zip}
                  </p>
                </div>

                <div className="flex items-start">
                  <FiPhone className="mr-3 flex-shrink-0 mt-1 w-5 h-5 text-primary-500" />
                  <a href={telHref(store.phone)} className="text-sm text-primary-600 hover:underline focus:outline-none">
                    {store.phone}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${store.address}, ${store.city}, ${store.state} ${store.zip}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-primary-400 to-primary-600 text-white rounded-lg shadow-md shadow-primary-500/30 hover:shadow-lg hover:-translate-y-0.5 transition-all font-semibold text-sm focus:outline-none"
                >
                  Get Directions
                </a>
                <a
                  href={telHref(store.phone)}
                  className="flex-1 text-center px-4 py-2 border-2 border-primary-200 text-primary-600 rounded-lg hover:bg-primary-50 hover:border-primary-400 transition-all font-semibold text-sm focus:outline-none"
                >
                  Call Store
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-secondary-600">No stores found in the selected state.</p>
          </div>
        )}
      </div>
    </section>
  );
}
