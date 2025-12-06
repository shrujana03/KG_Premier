// components/About/Story.jsx
export default function Story() {
    return (
      <section className="pt-32 pb-20 bg-secondary-50 relative overflow-hidden">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-bold mb-6 text-3xl md:text-4xl">Our Story</h1>
            <p className="text-xl text-secondary-600 mb-10">
              RBFC was established in 2017 with the vision of creating a sustainable business that prioritizes both cutting-edge technology and community engagement.
              We believe in the power of connectivity to bring people together and foster collective growth. Our roots are grounded in core values of family, integrity,
              growth, and community engagement, which guide us in everything we do.
            </p>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <span className="inline-block rounded-full bg-primary-100 p-4 mb-4">
                {/* phone icon */}
                <svg className="w-10 h-10 text-primary-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h3 className="text-3xl font-bold mb-2">10+</h3>
              <p className="text-secondary-600">Years in Business</p>
            </div>
  
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <span className="inline-block rounded-full bg-primary-100 p-4 mb-4">
                <svg className="w-10 h-10 text-primary-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h3 className="text-3xl font-bold mb-2">#1</h3>
              <p className="text-secondary-600">Regional Dealer</p>
            </div>
  
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <span className="inline-block rounded-full bg-primary-100 p-4 mb-4">
                <svg className="w-10 h-10 text-primary-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <h3 className="text-3xl font-bold mb-2">5</h3>
              <p className="text-secondary-600">States &amp; Growing</p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  