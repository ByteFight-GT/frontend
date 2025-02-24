// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Hero, Hosts, About, GetStarted } from './components';


export default function Home() {
  return (
    <main className="flex flex-col py-8 gap-16 h-full">            
      {/* Hero Section */}
      <Hero/>
      <About/>
      <GetStarted/>
      <Hosts/>
    </main>
  );
}