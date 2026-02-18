import AnimatedLogo from '@/app/(landing-nav)/sections/animated-logo';
import HeroSection from '@/app/(landing-nav)/sections/hero-section';
import LandingPageInfo from '@/app/(landing-nav)/landing-page-info';
import Footer from '@/components/footer';

import './landing.css';

export default function LandingPage() {
  return (
    <main className="landing-page-main">
      <div className="landing-page-hero">
        <AnimatedLogo />
        <HeroSection />
      </div>
      <LandingPageInfo />
      <Footer />
    </main>
  );
}

