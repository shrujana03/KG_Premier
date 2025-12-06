export default function Benefits() {
    const benefits = [
      { title: 'Competitive Compensation', text: 'Attractive base salary plus performance bonuses and commission structure.', icon: <path d="M13 2 3 14 12 14 11 22 21 10 12 10 13 2" /> },
      { title: 'Healthcare Benefits', text: 'Comprehensive medical, dental, and vision insurance for full-time employees.', icon: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /> },
      { title: 'Career Growth', text: 'Clear advancement paths and professional development opportunities.', icon: <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> },
    ];
  
    return (
      <section className="py-20 bg-secondary-50">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 h-full border border-secondary-100 hover:border-primary-300 hover:shadow-lg group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105">
              <div className="mb-6 relative rounded-full bg-primary-50 p-4 inline-block group-hover:animate-bounce">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-primary-500">
                  {b.icon}
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-500 transition-colors duration-300">{b.title}</h3>
              <p className="text-secondary-600 relative z-10">{b.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  