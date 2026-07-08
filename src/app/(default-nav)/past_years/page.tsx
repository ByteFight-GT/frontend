"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, CardContent } from "@/components";
import { Play, BookOpen, GraduationCap, ExternalLink, Download } from "lucide-react";

import pastYearsData from "@/content/past_years.json";

type YearEntry = {
  id: string;
  year: number;
  title: string;
  subtitle?: string;
  docsCodeName?: string;
  downloadsCodeName?: string;
  gameDownloadUrl?: string;
  gameFileName?: string | null;
  sampleAgentFileName?: string | null;
  competition_code_name?: string; // legacy fallback for older entries
  videos?: {
    label: string;
    url: string;
  }[];
  descriptionHtml?: string; // use HTML when you want line breaks / formatting
  lecturesUrl?: string;
};

export default function PastYears() {
  const router = useRouter();

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-10 py-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-end">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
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
        {pastYearsData.map((entry: YearEntry) => (
          (() => {
            const downloadsCode = entry.downloadsCodeName ?? entry.competition_code_name;
            const gameFileName = entry.gameFileName ?? "game.zip";
            const sampleAgentFileName = entry.sampleAgentFileName ?? "sample_agent.zip";
            const hasGameDownload = Boolean(entry.gameDownloadUrl || (downloadsCode && entry.gameFileName !== null));
            const hasSampleAgentDownload = Boolean(downloadsCode && entry.sampleAgentFileName !== null);
            const gameDownloadHref = entry.gameDownloadUrl ?? `/past_years/${downloadsCode}/${gameFileName}`;

            return (
          <Card
            key={entry.id}
            className="bg-card border-2 border-border rounded-xl p-0 shadow-lg overflow-hidden group"
          >
            <CardContent className="flex flex-col gap-6 p-8">
              {/* Title and Year Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-foreground transition-colors">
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
                  {(entry.docsCodeName || entry.competition_code_name) && (
                    <Button
                      onClick={() => router.push(`/game-docs/${entry.docsCodeName ?? entry.competition_code_name}/index.html`!)}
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

              {/* Download buttons (game.zip, sample_agent.zip) — before Tournament Videos */}
              {(hasGameDownload || hasSampleAgentDownload) && (
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-stretch w-full gap-3 pt-4 border-t border-border">
                  {hasGameDownload && (
                    <Button
                      asChild
                      variant="outline"
                      className="w-full sm:w-auto justify-start sm:justify-center border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    >
                      <a
                        href={gameDownloadHref}
                        {...(!entry.gameDownloadUrl ? { download: true } : {})}
                        {...(entry.gameDownloadUrl
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {entry.gameDownloadUrl ? "Download the Game" : "Download the Game"}
                      </a>
                    </Button>
                  )}
                  {hasSampleAgentDownload && (
                    <Button
                      asChild
                      variant="outline"
                      className="w-full sm:w-auto justify-start sm:justify-center border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    >
                      <a href={`/past_years/${downloadsCode}/${sampleAgentFileName}`} download>
                        <Download className="w-4 h-4 mr-2" />
                        Download a Sample Agent
                      </a>
                    </Button>
                  )}
                </div>
              )}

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
            );
          })()
        ))}
      </div>
    </div>
  );
}
