import AnimatedLogo from '@/app/(landing-nav)/sections/animated-logo';
import HeroSection from '@/app/(landing-nav)/sections/hero-section';
import LandingPageInfo from '@/app/(landing-nav)/landing-page-info';
import Footer from '@/components/footer';

import './landing.css';
import Navbar from '@/components/Navbar';

export default async function Home() {
  return (
    <main className="landing-page-main">
      <div className='sticky top-0 left-0 z-50'>
        <Navbar onLandingPage />
      </div>
      <div className="landing-page-hero">
        <AnimatedLogo />
        <HeroSection />
      </div>
      <LandingPageInfo />
      <Footer />
    </main>
  );
}