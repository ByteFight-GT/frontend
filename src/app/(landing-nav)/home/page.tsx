import LandingPage from '@/app/(landing-nav)/landing-page';

/**
 * Explicit landing route.
 * Keep `/` as the smart entrypoint (redirects signed-in users to compete),
 * but `/home` should always show the actual home/landing page.
 */
export default async function Home() {
  return <LandingPage />;
}