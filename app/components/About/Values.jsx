export default function Values() {
    const items = [
      { title: 'Family', desc: 'We treat our customers and team members like family.' },
      { title: 'Integrity', desc: 'Honesty and transparency are at the core of everything we do.' },
      { title: 'Growth', desc: 'We strive for continuous improvement and expansion.' },
      { title: 'Community', desc: "We're dedicated to making a positive impact in the neighborhoods we serve." },
    ];
  
    return (
      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <h2 className="font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-secondary-600">The principles that guide everything we do at RB First Connect.</p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((it) => (
              <div key={it.title} className="bg-white rounded-2xl shadow-lg p-8 h-full border border-secondary-100 hover:border-primary-300 transition-all">
                <div className="rounded-full bg-primary-50 p-4 inline-block mb-6">
                  {/* simple icon placeholder */}
                  <svg className="w-12 h-12 text-primary-500" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" /></svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">{it.title}</h3>
                <p className="text-secondary-600">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  