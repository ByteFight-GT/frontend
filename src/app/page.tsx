// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Hero, Hosts, About, GetStarted } from './components';
import { createClient } from '@/utils/server';

export default async function Home() {
   const supabase = await createClient();
  
    const {
      data: { session },
    } = await supabase.auth.getSession();
    console.log("SESSION", session)
  return (
    <main>            
      {/* Hero Section */}
      <Hero session={session}/>
      <About session={session}/>
      <GetStarted/>
      <Hosts/>
    </main>
  );
}