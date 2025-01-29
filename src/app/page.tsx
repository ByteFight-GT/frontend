// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import PartnersAutoscrollCarousel from "@/components/partners-carousel";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col py-8 gap-16">
      {/* Hero Section */}
      <section className="w-full bg-background">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center space-y-8 text-center">
            <img
              src="/logo.png"
              alt="logo"
              className="w-1/2 lg:w-[400px] pb-8"
            />
            <div className="flex flex-col items-center space-y-4 text-center">
              <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                Welcome to the official <span className="text-yellow-400">ByteFight</span> Portal
              </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Your gateway at <span className="text-yellow-400">Georgia Tech</span> to Git Gud at algorithms and compete for glory. 
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <section>
        <PartnersAutoscrollCarousel/>
      </section> */}

    </main>
  );
}