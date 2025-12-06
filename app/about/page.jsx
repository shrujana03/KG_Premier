// app/about/page.jsx
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Story from '../components/About/Story';
import StatsCarousel from '../components/About/StatsCarousel';
import MissionVision from '../components/About/MissionVision';
import Values from '../components/About/Values';
import JourneyTimeline from '../components/About/JourneyTimeline';
import Leadership from '../components/About/Leadership';

export const metadata = {
  title: 'About — RB First Connect',
  description: 'RB First Connect — Our story, mission, values and leadership.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Story />

        {/* Stats / carousel (states, customers, years) */}
        <section className="py-20 bg-secondary-50">
          <div className="container-custom">
            <StatsCarousel />
          </div>
        </section>

        <MissionVision />

        <Values />

        <JourneyTimeline />

        <Leadership />
      </main>

      <Footer />
    </div>
  );
}
