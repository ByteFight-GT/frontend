"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function DevsPage() {
  const developers = [
    {
      name: "Roopjeet Singh",
      role: "President",
      image: "/Devs_images/Roopjeet.jpeg",
      linkedin: "https://www.linkedin.com/in/roopjeet-singh-166a3127b/",
    },
    {
      name: "Marianna Cao",
      role: "President",
      image: "/Devs_images/Marianna.jpeg",
      linkedin: "https://www.linkedin.com/in/mariannacao/",
    },
    {
      name: "Jaeheon Shim",
      role: "Infrastructure Lead",
      image: "/Devs_images/Jaeheon.jpeg",
      linkedin: "https://www.linkedin.com/in/jaeheonshim/",
    },
    {
      name: "Michael Sheng",
      role: "Frontend Lead",
      image: "/Devs_images/Michael.jpeg",
      linkedin: "https://www.linkedin.com/in/msh379/",
    },
    {
      name: "Tanishq Punj",
      role: "Backend Developer, Outreach",
      image: "/Devs_images/Tanishq.jpeg",
      linkedin: "https://www.linkedin.com/in/tanishq-punj-64b928244/",
    },
    {
      name: "Ioannis Mermigkas",
      role: "Infrastructure Developer",
      image: "/Devs_images/JohnM.jpg",
      linkedin: "https://www.linkedin.com/in/john-mermigkas-61997117b/",
    },
    {
      name: "Henry Liao",
      role: "Founder & Advisor (Engine & Client)",
      image: "/Devs_images/Henry.jpeg",
      linkedin: "https://www.linkedin.com/in/henry-l-890470198/",
    }
  ];

  const alumni = [
    {
      name: "Tyler Kwok",
      role: "Founder & Advisor (Infrastructure & Frontend)",
      image: "/Devs_images/Tyler.jpeg",
      linkedin: "https://www.linkedin.com/in/tylerkwok/",
    },
    {
      name: "Miguel Schlicht",
      role: "Infrastructure & Frontend Developer",
      image: "/Devs_images/MiguelS.jpg",
      linkedin: "https://www.linkedin.com/in/miguel-schlicht/",
    },
    {
      name: "Revanth Reddy",
      role: "Frontend Developer",
      image: "/Devs_images/Revanth.jpg",
      linkedin: "https://www.linkedin.com/in/revbr/",
    },
    {
      name: "Alex Thummalapalli",
      role: "Frontend Developer",
      image: "/Devs_images/AlexT.jpg",
      linkedin: "https://www.linkedin.com/in/alext101/",
    },
  ];


  const advisors = [
    {
      name: "Abrahim Ladha",
      role: "Main Advisor",
      image: "/Devs_images/Ladha.jpg",
      linkedin: "https://faculty.cc.gatech.edu/~ladha/",
    },
    {
      name: "Pedro Feijoo-Garcia",
      role: "Research Mentor",
      image: "/Devs_images/PFeijooGarcia.jpeg",
      linkedin: "https://www.pfeijoo.com/",
    },
    {
      name: "Aaron Hillegass",
      role: "Academic Collaborator",
      image: "/Devs_images/hillegass.jpg",
      linkedin: "https://www.linkedin.com/in/aaronhillegass/",
    },
    {
      name: "Thad Starner",
      role: "Academic Collaborator",
      image: "/Devs_images/starner.jpg",
      linkedin: "https://faculty.cc.gatech.edu/~thad/",
    },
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
        {alumni.map((alum, index) => (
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
        {advisors.map((advisor, index) => (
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
    </div>
  );
}
