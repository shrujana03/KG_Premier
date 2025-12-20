'use client';

import { useState } from 'react';
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi';

export default function StoreLocator() {
  const [selectedState, setSelectedState] = useState('all');
  
  // Sample store data - replace with actual data
  const stores = [
    { id: 1, name: 'KP Premier - Bridgeton', address: '12110 St Charles Rock Rd, Bridgeton, MO 63044', phone: '(314) 291-0000', state: 'Missouri', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
    { id: 2, name: 'KP Premier - St. Louis', address: '1234 Main St, St. Louis, MO 63101', phone: '(314) 555-0100', state: 'Missouri', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
    { id: 3, name: 'KP Premier - Kansas City', address: '5678 Oak Ave, Kansas City, MO 64108', phone: '(816) 555-0200', state: 'Missouri', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
    { id: 4, name: 'KP Premier - Pittsburgh', address: '2009 Mackenzie Way, Suite 100, Cranberry Twp, PA 16066', phone: '(412) 540-0000', state: 'Pennsylvania', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
    { id: 5, name: 'KP Premier - Philadelphia', address: '123 Market St, Philadelphia, PA 19106', phone: '(215) 555-0300', state: 'Pennsylvania', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
    { id: 6, name: 'KP Premier - Columbus', address: '456 High St, Columbus, OH 43215', phone: '(614) 555-0400', state: 'Ohio', hours: 'Mon-Sat: 10AM-7PM, Sun: 12PM-5PM' },
  ];

  const states = ['all', ...new Set(stores.map(store => store.state))];
  
  const filteredStores = selectedState === 'all' 
    ? stores 
    : stores.filter(store => store.state === selectedState);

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
                className={`px-6 py-2 rounded-full font-medium transition-all focus:outline-none ${
                  selectedState === state
                    ? 'bg-primary-500 text-gray-800 shadow-lg'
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
              className="bg-white rounded-xl shadow-lg border border-secondary-100 p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold mb-3 text-primary-600">{store.name}</h3>
              
              <div className="space-y-3 text-secondary-600">
                <div className="flex items-start">
                  <FiMapPin className="mr-3 flex-shrink-0 mt-1 w-5 h-5 text-primary-500" />
                  <p className="text-sm">{store.address}</p>
                </div>
                
                <div className="flex items-start">
                  <FiPhone className="mr-3 flex-shrink-0 mt-1 w-5 h-5 text-primary-500" />
                  <a href={`tel:${store.phone}`} className="text-sm text-primary-600 hover:underline focus:outline-none">
                    {store.phone}
                  </a>
                </div>
                
                <div className="flex items-start">
                  <FiClock className="mr-3 flex-shrink-0 mt-1 w-5 h-5 text-primary-500" />
                  <p className="text-sm">{store.hours}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition font-medium text-sm focus:outline-none"
                >
                  Get Directions
                </a>
                <a
                  href={`tel:${store.phone}`}
                  className="flex-1 text-center px-4 py-2 border border-primary-500 text-primary-600 rounded-lg hover:bg-primary-50 transition font-medium text-sm focus:outline-none"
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

