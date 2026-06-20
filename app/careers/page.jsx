import Hero from '../components/Careers/Hero';
import WhyWorkWithUs from '../components/Careers/WhyWorkWithUs';
import Benefits from '../components/Careers/Benefits';
import Openings from '../components/Careers/Openings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Careers - KG Premier',
  description: 'Join our team at KG Premier and build a rewarding career.',
};

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <WhyWorkWithUs />
        <Benefits />
        <Openings />
      </main>
      <Footer />
    </div>
  );
}
