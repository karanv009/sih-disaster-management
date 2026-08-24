import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import DisasterTypes from '@/components/DisasterTypes';
import RoleSection from '@/components/RoleSection';
import EmergencyCTA from '@/components/EmergencyCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      {/* 1. Navbar */}
      <Navbar />

      <main className="grow">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Live Situation Statistics */}
        <Stats />

        {/* 4 & 7. What We Do & Platform Features */}
        <Features />

        {/* 5. How It Works */}
        <HowItWorks />

        {/* 6. Disaster Types */}
        <DisasterTypes />

        {/* 8. Citizen vs Authority Section */}
        <RoleSection />

        {/* 9. Emergency CTA */}
        <EmergencyCTA />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
