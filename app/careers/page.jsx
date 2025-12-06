import Hero from '../components/Careers/Hero';
import WhyWorkWithUs from '../components/Careers/WhyWorkWithUs';
import Benefits from '../components/Careers/Benefits';
import Openings from '../components/Careers/Openings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Careers - RB First Connect',
  description: 'Join our team at RB First Connect and build a rewarding career.',
};

export default function CareersPage() {
  return (
    <main className="flex-grow">
      <Navbar />
      <Hero />
      <WhyWorkWithUs />
      <Benefits />
      <Openings />
          <Footer />

    </main>
  );
}
