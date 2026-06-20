import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Team/Hero';
import TeamGrid from '../components/Team/TeamGrid';

export const metadata = {
  title: 'Our Team — KG Premier',
  description: "Meet the regional managers leading KG Premier's 77 stores across 9 states.",
};

export default function TeamPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TeamGrid />
      </main>
      <Footer />
    </div>
  );
}
