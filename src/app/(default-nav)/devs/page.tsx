"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { GenericPage } from "@/components/generic-page";
import { Card, CardContent } from "@/components/ui/card";

import devsData from "@/content/devs.json";

export default function DevsPage() {
  return (
    <GenericPage
      variant="thin"
      titleEle="Development Team"
      subtitleEle="Meet the talented developers behind ByteFight!"
    >
      <div className="my-6">
        <h2 className="scroll-m-20 text-3xl font-bold">Main Team</h2>
        <p className="text-secondary-foreground text-sm mt-1">
          Currently active ByteFight Developers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.devs.map((dev, index) => (
          <ContributorCard key={index} person={dev} />
        ))}
      </div>

      <br />

      <div className="my-6">
        <h2 className="scroll-m-20 text-3xl font-bold">Alumni</h2>
        <p className="text-secondary-foreground text-sm mt-1">
          Former team members who contributed to ByteFight.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.alumni.map((alum, index) => (
          <ContributorCard key={index} person={alum} />
        ))}
      </div>

      <br />

      <div className="mt-12 mb-4">
        <h2 className="scroll-m-20 text-3xl font-bold">Advisors</h2>
        <p className="text-secondary-foreground text-sm mt-1">
          Georgia Tech staff that have mentored and contributed to ByteFight.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {devsData.advisors.map((advisor, index) => (
          <ContributorCard key={index} person={advisor} />
        ))}
      </div>
    </GenericPage>
  );
}

function ContributorCard({ person }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card
        className="h-full bg-background border rounded-lg p-6 shadow-sm hover:border-muted-foreground duration-100 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <CardContent className="flex flex-col items-center text-center">
          <Image
            src={person.image ?? "/user_logo.png"}
            alt={person.name}
            width={80}
            height={80}
            className="w-20 h-20 rounded-full object-cover"
          />

          <h3 className="font-bold text-lg mt-4">{person.name}</h3>
          <p className="text-muted-foreground text-sm whitespace-pre-line">
            {person.role}
          </p>
          {person.bio && (
            <p className="text-xs mt-1 text-foreground/90">{person.bio}</p>
          )}
        </CardContent>
      </Card>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-background border rounded-lg shadow-lg w-full max-w-sm p-6 relative flex flex-col items-center text-center cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground font-bold"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
            <Image
              src={person.image ?? "/user_logo.png"}
              alt={person.name}
              width={96}
              height={96}
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <h3 className="font-bold text-xl">{person.name}</h3>
            <p className="text-muted-foreground text-sm whitespace-pre-line mb-4">
              {person.role}
            </p>

            {person.contributions && (
              <div className="mb-6 w-full text-left bg-muted p-3 rounded-md text-sm">
                <span className="font-semibold block mb-1">Contributions:</span>
                <span className="text-muted-foreground whitespace-pre-wrap">
                  {person.contributions}
                </span>
              </div>
            )}

            {person.linkedin && (
              <Link
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-md py-2 px-4 text-sm font-semibold transition-colors"
              >
                LinkedIn
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
