// import Image from "next/image";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center space-y-4 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              Welcome to the official ByteFight Portal
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Your gateway to competitive coding challenges and skill development.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}