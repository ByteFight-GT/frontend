import AnimatedLogo from '@/app/(landing-nav)/sections/animated-logo';
import HeroSection from '@/app/(landing-nav)/sections/hero-section';
import LandingPageInfo from '@/app/(landing-nav)/landing-page-info';
import Footer from '@/components/footer';
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { createClient } from "@/utils/server";

import './landing.css';
import Navbar from '@/components/Navbar';

export default async function Home() {
  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (token) {
      return redirect("/compete/bf2026");
    }
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return redirect("/compete/bf2026");
    }
  }
  return (
    <main className="landing-page-main">
      <div className='sticky top-0 left-0 z-50'>
        <Navbar />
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