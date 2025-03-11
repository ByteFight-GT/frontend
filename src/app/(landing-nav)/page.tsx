import { createClient } from '@/utils/server';
import AnimatedLogo from '@/components/animated-logo';
import Navbar from '@/components/nav';
import HeroSection from '@/components/hero-section';
import LandingPageInfo from '@/components/landing-page-info';
import Footer from '@/components/footer';

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <main className="w-full h-fit overflow-x-hidden bg-black">
      <div className="relative w-full pb-16 lg:pb-0 lg:min-h-[calc(100vh)] h-fit flex bg-black overflow-visible items-center flex-col">
        <AnimatedLogo />
        <Navbar />
        <HeroSection />
      </div>
      <LandingPageInfo />
      <Footer />
    </main>
  );
}