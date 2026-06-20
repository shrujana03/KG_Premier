// components/About/MissionVision.jsx
export default function MissionVision() {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-200 to-orange-100 rounded-[2rem] blur-2xl opacity-60 -z-10" />
              <img
                alt="KG Premier Team Meeting"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                src="/about.jpeg"
              />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission &amp; Vision</h2>

              <h3 className="text-xl font-semibold text-primary-500 mb-4">Mission</h3>
              <p className="text-lg text-secondary-600 mb-6">
                Our mission is to deliver exceptional mobile phone services and plans that offer our customers the best value and access to the most advanced network technology.
                We strive to build strong connections within our community, ensuring integrity in all our operations.
              </p>

              <h3 className="text-xl font-semibold text-primary-500 mb-4">Vision</h3>
              <p className="text-lg text-secondary-600 mb-6">
                To be the most trusted wireless provider in our markets, known for our community focus, technological expertise, and unparalleled customer service.
              </p>

              <div className="mt-8">
                <div className="text-left">
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-gradient-primary">
                    500,000+
                  </div>
                  <div className="text-lg text-secondary-800 font-medium">
                    Customers Served
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  