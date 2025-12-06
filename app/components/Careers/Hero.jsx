export default function Hero() {
    return (
      <section className="pt-32 pb-20 bg-secondary-50 relative overflow-hidden">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-secondary-600 mb-10">
            Build your career with RB First Connect, where we value growth, innovation, and exceptional customer service.
          </p>
          <button className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl text-lg px-8 py-4">
            <span className="mr-2">
              {/* Briefcase icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase">
                <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </span>
            View Open Positions
          </button>
        </div>
      </section>
    );
  }
  