// app/contact/page.jsx
import Hero from '../components/Contact/Hero';
import ContactForm from '../components/Contact/ContactForm';
import ContactDetails from '../components/Contact/ContactDetails';
import FAQ from '../components/Contact/FAQ';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Contact — RB First Connect',
  description: 'Contact RB First Connect — get support, locations, hours and more.',
};

export default function ContactPage() {
  return (
    <main className="flex-grow">
      <Navbar />
      <Hero />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactDetails />
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <h2 className="font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-secondary-600">
              Find quick answers to common questions about our services.
            </p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" style={{ width: 96 }} />
          </div>

          <FAQ />
        </div>
      </section>
      <Footer />
    </main>
  );
}
