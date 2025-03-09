// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Hero, Hosts, About, GetStarted, Sponsors, Prizes } from './components';
import { createClient } from '@/utils/server';

export default async function Home() {
   const supabase = await createClient();
  
    const {
      data: { session },
    } = await supabase.auth.getSession();
        
  return (
    <main>            
      {/* Hero Section */}
      <Hero session={session}/>
      <Sponsors/>
      <About session={session}/>
      <GetStarted/>
      <Prizes/>
      <Hosts/>
    </main>
  );
}