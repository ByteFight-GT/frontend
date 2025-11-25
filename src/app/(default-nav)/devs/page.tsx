"use client";

import { GenericPage } from "@/components/generic-page";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

import devsData from "@/content/devs.json";

export default function DevsPage() {

  return (
    <GenericPage 
    variant="thin" 
    titleEle="Development Team" 
    subtitleEle="Meet the talented developers behind ByteFight!">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.devs.map((dev, index) => (
          <Card
            key={index}
            className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() => {
              if (dev.linkedin) {
                window.open(dev.linkedin, "_blank", "noopener,noreferrer");
              }
            }}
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

      <div className="flex flex-col gap-4 mt-12">
        <div className="flex flex-row justify-between">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight lg:text-4xl">
            Alumni
          </h2>
        </div>
        <p className="leading-7">
          Former team members who contributed to ByteFight.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.alumni.map((alum, index) => (
          <Card
            key={index}
            className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() => {
              if (alum.linkedin) {
                window.open(alum.linkedin, "_blank", "noopener,noreferrer");
              }
            }}
          >
            <CardContent className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full overflow-hidden">
                {alum.image ? (
                  <Image
                    src={alum.image}
                    alt={alum.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src="/user_logo.png"
                    alt={alum.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{alum.name}</h3>
                <p className="text-muted-foreground text-sm">{alum.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

       <div className="flex flex-col gap-4 mt-12">
        <div className="flex flex-row justify-between">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight lg:text-4xl">
            Advisors
          </h2>
        </div>
        <p className="leading-7">
          Georgia Tech staff that have mentored and contributed to ByteFight.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.advisors.map((advisor, index) => (
          <Card
            key={index}
            className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() => {
              if (advisor.linkedin) {
                window.open(advisor.linkedin, "_blank", "noopener,noreferrer");
              }
            }}
          >
            <CardContent className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full overflow-hidden">
                {advisor.image ? (
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src="/user_logo.png"
                    alt={advisor.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{advisor.name}</h3>
                <p className="text-muted-foreground text-sm">{advisor.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </GenericPage>
  );
}
