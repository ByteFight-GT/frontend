"use client";

import React from "react";
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, BookOpen, GraduationCap, ExternalLinkIcon } from "lucide-react";

import pastYearsData from "@/content/past_years.json";
import { GenericPage } from "@/components/generic-page";
import { yearToColor } from "./hashYearColor";
import Image from "next/image";
import "./page.css";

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
  previewImage?: string; // url
};

export default function PastYears() {
  return (
    <GenericPage
    variant="thin" 
    titleEle="Past Years" 
    subtitleEle="Take a peek into the exciting history of ByteFight!">

      {/* Year Cards */}
      <div className="grid grid-cols-1 gap-8">
        {pastYearsData.map((entry: YearEntry) => (
          <Card key={entry.title} className="shadow-lg overflow-hidden group">
            <CardContent className="flex flex-col gap-4 p-4">
              {/* Title and Year Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <CardHeader className="text-3xl">
                      <p 
                      className="pastyear-card-year-tag lg:inline lg:mr-4"
                      style={{
                        backgroundColor: yearToColor(entry.year),
                      }}> {entry.year}</p>
                      {entry.title}
                    </CardHeader>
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
                    <Link href={entry.docsRoute} target="_blank" rel="noopener noreferrer">
                      <Button><BookOpen /> Documentation</Button>
                    </Link>
                  )}
                  {entry.lecturesUrl && (
                    <Link href={entry.lecturesUrl} target="_blank" rel="noopener noreferrer">
                      <Button><GraduationCap /> Lectures</Button>
                    </Link>
                  )}
                </div>
              </div>

              <hr />

              <div className="w-full flex flex-col-reverse lg:flex-row gap-4 justify-between">
                <div className="space-y-8">
                  {/* Videos Section */}
                  {entry.videos && entry.videos.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <h3 className="pastyear-card-section-header">./ Videos</h3>
                      <div className="flex flex-col gap-3">
                        {entry.videos.map((v, i) => (
                          <Link
                          key={i}
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/video flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover/video:bg-primary/20 transition-colors">
                              <Play className="w-5 h-5 text-primary" />
                            </div>
                            <span className="flex-1 text-foreground group-hover/video:text-primary transition-colors font-medium">
                              {v.label}
                            </span>
                            <ExternalLinkIcon className="w-4 h-4 text-muted-foreground group-hover/video:text-primary transition-colors" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  {entry.descriptionHtml && (
                    <div className="flex flex-col gap-2">
                      <h3 className="pastyear-card-section-header">./ About</h3>
                      <div dangerouslySetInnerHTML={{ __html: entry.descriptionHtml }} />
                    </div>
                  )}
                </div>

                <div className="w-full lg:w-1/3 flex-shrink-0">
                  {entry.previewImage && (
                    <Image
                      src={entry.previewImage}
                      alt={`Preview for ${entry.title}`}
                      width={600}
                      height={600}
                      className="rounded-lg border border-border object-cover w-full max-w-md"
                    />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

    </GenericPage>
  );
}
