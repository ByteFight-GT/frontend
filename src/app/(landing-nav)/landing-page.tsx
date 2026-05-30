import AnimatedLogo from '@/app/(landing-nav)/sections/animated-logo';
import HeroSection from '@/app/(landing-nav)/sections/hero-section';
import LandingPageInfo from '@/app/(landing-nav)/landing-page-info';

export default function LandingPage() {
  return (
    <>
      <div className="landing-page-hero">
        <AnimatedLogo />
        <HeroSection />
      </div>
      <LandingPageInfo />
    </>
  );
}

