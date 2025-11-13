"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, BookOpen, GraduationCap, ExternalLink } from "lucide-react";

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
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-10 py-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-end">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent">
            Past Years
          </h1>
        </div>
        <p className="leading-7 text-muted-foreground text-lg">
          Previous editions of ByteFight — click into a year to watch matches
          and view resources.
        </p>
      </div>

      {/* Year Cards */}
      <div className="grid grid-cols-1 gap-8">
        {pastYears.map((entry) => (
          <Card
            key={entry.year}
            className="bg-card border-2 border-border rounded-xl p-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/50 overflow-hidden group"
          >
            <CardContent className="flex flex-col gap-6 p-8">
              {/* Title and Year Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {entry.title}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-semibold text-sm border border-primary/30">
                      {entry.year}
                    </span>
                  </div>
                  {entry.subtitle && (
                    <p className="text-muted-foreground mt-2 text-base">
                      {entry.subtitle}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 flex-wrap">
                  {entry.docsRoute && (
                    <Button
                      onClick={() => router.push(entry.docsRoute!)}
                      variant="outline"
                      className="border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Documentation
                    </Button>
                  )}
                  {entry.lecturesUrl && (
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    >
                      <Link
                        href={entry.lecturesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GraduationCap className="w-4 h-4 mr-2" />
                        Lectures
                      </Link>
                    </Button>
                  )}
                </div>
              </div>

              {/* Videos Section */}
              {entry.videos && entry.videos.length > 0 && (
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Play className="w-5 h-5 text-primary" />
                    Tournament Videos
                  </h3>
                  <div className="flex flex-col gap-3">
                    {entry.videos.map((v, i) => (
                      <a
                        key={i}
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/video flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover/video:bg-primary/20 transition-colors">
                          <Play className="w-5 h-5 text-primary" />
                        </div>
                        <span className="flex-1 text-foreground group-hover/video:text-primary transition-colors font-medium">
                          {v.label}
                        </span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover/video:text-primary transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {entry.descriptionHtml && (
                <div className="pt-4 border-t border-border">
                  <div
                    className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold"
                    dangerouslySetInnerHTML={{ __html: entry.descriptionHtml }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
