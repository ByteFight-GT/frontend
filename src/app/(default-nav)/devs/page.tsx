"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function DevsPage() {
  const developers = [
    { name: "Henry", role: "Founder", image: null },
    { name: "Roopjeet Singh", role: "President", image: null },
    { name: "Marianna Cao", role: "President", image: null },
    { name: "Jaehyon Shim", role: "Infrastructure Lead", image: null },
    { name: "Michael Sheng", role: "Frontend Lead", image: null },
    { name: "Jessica Wang", role: "Mobile Developer", image: null },
    { name: "Ryan Thompson", role: "Data Scientist", image: null },
    { name: "Lisa Anderson", role: "Product Manager", image: null },
    { name: "James Wilson", role: "Security Engineer", image: null },
    { name: "Maria Garcia", role: "QA Engineer", image: null },
    // To add a custom image, set image: "/path/to/image.jpg" instead of null
    // Example: { name: "John Doe", role: "Developer", image: "/custom-avatar.jpg" }
  ];

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Development Team
          </h1>
        </div>
        <p className="leading-7">
          Meet the talented developers behind ByteFight.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {developers.map((dev, index) => (
          <Card
            key={index}
            className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300"
          >
            <CardContent className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full overflow-hidden">
                {dev.image ? (
                  <Image
                    src={dev.image}
                    alt={dev.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src="/user_logo.png"
                    alt={dev.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{dev.name}</h3>
                <p className="text-muted-foreground text-sm">{dev.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
