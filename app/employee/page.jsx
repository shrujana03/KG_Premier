// app/employee/page.jsx
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AccessoryRequest from '../components/Employee/AccessoryRequest';

export const metadata = {
  title: 'Employee — KG Premier',
  description: 'KG Premier employee tools — submit accessory requests for your store.',
};

export default function EmployeePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Header */}
        <section className="bg-secondary-900 pt-32 pb-20">
          <div className="container-custom text-center">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-bold tracking-wide uppercase">
              Employee Portal
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
              Accessory Requests
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Need accessories for your store? Send your request to the team in a few clicks.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-20 bg-secondary-50">
          <div className="container-custom">
            <AccessoryRequest />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
