export default function WhyWorkWithUs() {
    const items = [
      { title: 'Growth Opportunities', text: 'With 80+ locations and continued expansion, there are abundant opportunities for advancement.' },
      { title: 'Supportive Culture', text: "We foster a family-like atmosphere where team members feel valued and supported." },
      { title: 'Industry Leading Training', text: "Receive comprehensive training to help you succeed in your role and advance your career." },
    ];
  
    return (
      <section className="py-20 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div>
            <div className="relative">
              <img src="https://i.postimg.cc/1RbnGXMs/rbfcjoin.webp" alt="RBFC Team" className="w-full h-auto object-cover rounded-[32px]" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Work With Us?</h2>
            <p className="text-lg text-secondary-600 mb-8">
              At RB First Connect, we believe our team members are our greatest asset. We're committed to creating a positive, supportive work environment where you can grow professionally while making a difference in the communities we serve.
            </p>
            <div className="space-y-6">
              {items.map((item, idx) => (
                <div key={idx} className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-primary-500">
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-secondary-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
  