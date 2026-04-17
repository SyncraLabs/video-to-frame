import GlowBackground from '@/components/landing/GlowBackground';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import Marquee from '@/components/landing/Marquee';
import BentoGrid from '@/components/landing/BentoGrid';
import HowItWorks from '@/components/landing/HowItWorks';
import UseCases from '@/components/landing/UseCases';
import CTA from '@/components/landing/CTA';
import LandingFooter from '@/components/landing/LandingFooter';

export default function Home() {
  return (
    <>
      <GlowBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <BentoGrid />
        <HowItWorks />
        <UseCases />
        <CTA />
      </main>
      <LandingFooter />
    </>
  );
}
