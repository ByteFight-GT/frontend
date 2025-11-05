"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

type YearEntry = {
  year: number;
  title: string;
  subtitle?: string;
  videos?: {
    label: string;
    url: string;
  }[];
  descriptionHtml?: string; // use HTML when you want line breaks / formatting
  docsRoute?: string; // route to push to with router.push(...)
  lecturesUrl?: string;
};

const pastYears: YearEntry[] = [
  {
    year: 2025,
    title: "ByteFight 2025: Snake",
    videos: [
      {
        label: "Watch the 2025 Final Tournament here!",
        url: "https://www.youtube.com/watch?v=YMaVsT0gEHE", // replace with real URL
      },
      {
        label: "Watch the 2025 Mid Season Tournament here!",
        url: "https://www.youtube.com/watch?v=NDk6TRl0CYY&t=1565s", // replace with real URL
      },
    ],
    // keep the exact copy you provided; stored as simple HTML so we can preserve line breaks
    descriptionHtml: `
      <p>Welcome to Georgia Tech's inaugural ByteFight competition! In the distant future, the digital world is overrun with hyper-intelligent cyber-serpents. They hurtle across the neon landscape in a scramble for domination, constrained only by their programmed protocols: Consume. Grow. Survive.</p><br/>
      <p><strong>This is ByteFight 2025: Snake.</strong></p>
    `,
    docsRoute: "/game-docs/Snake_2024/index.html",
    lecturesUrl:
      "https://www.youtube.com/watch?v=GpGqJbBeRnY&list=PLj12cZjIhD06kLfmWMmulYLezoRuz5fqr", // replace with the real lectures URL or route
  },
  // Add more years here — just append another object to this array
];

export default function PastYears() {
  const router = useRouter();

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-end">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Past Years
          </h1>
        </div>
        <p className="leading-7 text-muted-foreground">
          Previous editions of ByteFight — click into a year to watch matches
          and view resources.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {pastYears.map((entry) => (
          <Card
            key={entry.year}
            className="bg-background border rounded-lg p-6 shadow-sm"
          >
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">
                    {entry.title}{" "}
                    <span className="text-sm text-muted-foreground">
                      ({entry.year})
                    </span>
                  </h2>
                  {entry.subtitle && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {entry.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {entry.docsRoute && (
                    <button
                      onClick={() => router.push(entry.docsRoute!)}
                      className="text-sm px-3 py-1 rounded-md border hover:bg-slate-50 transition"
                    >
                      Documentation
                    </button>
                  )}
                  {entry.lecturesUrl && (
                    <Link
                      href={entry.lecturesUrl}
                      className="text-sm px-3 py-1 rounded-md border hover:bg-slate-50 transition"
                    >
                      All {entry.year} lectures
                    </Link>
                  )}
                </div>
              </div>

              {entry.videos && entry.videos.length > 0 && (
                <div className="flex flex-col gap-2">
                  {entry.videos.map((v, i) => (
                    <a
                      key={i}
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm underline hover:text-primary"
                    >
                      {v.label}
                    </a>
                  ))}
                </div>
              )}

              {entry.descriptionHtml && (
                <div
                  className="prose max-w-none mt-2"
                  dangerouslySetInnerHTML={{ __html: entry.descriptionHtml }}
                />
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
