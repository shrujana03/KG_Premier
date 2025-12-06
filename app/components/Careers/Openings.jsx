export default function Openings() {
    const jobs = ['Store Managers', 'Sales Associates', 'District Managers', 'Support Staff'];
  
    return (
      <section id="openings" className="py-20 bg-white">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <h2 className="font-bold mb-4">Join Our Growing Team</h2>
          <p className="text-xl text-secondary-600 mb-6">
            We're always looking for talented individuals to join our team across our 80+ locations. Explore our current opportunities and find your perfect role.
          </p>
          <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto"></div>
  
          <div className="max-w-2xl mx-auto text-center mt-12">
            <div className="bg-white rounded-2xl shadow-lg border border-secondary-100 p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4">Current Opportunities</h3>
              <p className="text-secondary-600 mb-6">We have multiple positions available across various locations, including:</p>
              <ul className="text-left mb-8 space-y-3">
                {jobs.map((job, idx) => (
                  <li key={idx} className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-primary-500 flex-shrink-0">
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
                    <span className="ml-2">{job}</span>
                  </li>
                ))}
              </ul>
              <a href="https://www.indeed.com/cmp/Rbfc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl px-8 py-4 text-lg w-full md:w-auto">
                View All Positions & Apply
              </a>
              <p className="text-secondary-600 mt-4">Don't see the perfect role? Send your resume to <a href="mailto:info@rbfc.us" className="text-primary-500 hover:underline">info@rbfc.us</a></p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  