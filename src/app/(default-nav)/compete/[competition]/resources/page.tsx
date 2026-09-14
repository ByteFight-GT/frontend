import React from "react";

import path from "path";
import { existsSync } from "fs";
import { BookOpen, ExternalLink, FolderDown, PlaySquareIcon } from "lucide-react";

import { Button, Card, CardContent } from "@/components";
import ResourceCard from "./components/ResourceCard";


type CompeteResourcesProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteResources(props: CompeteResourcesProps) {

  const { competition } = await props.params;

  const docPath = `/comps/${competition}/docs/resources/index.html`;
  const docsExist = existsSync(path.join(process.cwd(), "public", docPath));
  
  return (
    <div className="flex flex-col max-w-4xl mx-auto px-8 gap-8">
      
      {/* 
      // TODO: add back when we have a global competitions context
      // otherwise we have to pull the name every time
      <nav className="flex items-center text-sm text-muted-foreground gap-2">
        <span className="hover:text-foreground cursor-default transition-colors">Resources</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground capitalize font-medium">
          {displayName}
        </span>
      </nav> */}

      {/* Header Section */}
      <header className="font-family-normal flex flex-col gap-4">
        <h1 className="scroll-m-20 text-4xl font-bold lg:text-5xl">
          Resources
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Find full technical specifications, API references, and competition rules here!
        </p>
      </header>

      {/* Additional External Resources */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ResourceCard 
          icon={FolderDown}
          title="Client Downloads"
          description="Download player_files.zip and read the installation.md. Download the player files and your preferred client version to start developing."
          linkText="Open Google Drive"
          href="https://drive.google.com/drive/folders/1TzzlKlM2wT8nvdzCBMrqZJGEs-V1wzsh?usp=sharing" // Add your Google Drive link here
        />

        <ResourceCard 
          icon={PlaySquareIcon}
          title="YouTube Channel"
          description="Watch tutorials, stream VODs, and catch the latest match highlights."
          linkText="Open YouTube"
          href="https://www.youtube.com/@ByteFight-i3i" // Add your YouTube link here
        />
      </section>

      {docsExist && (
        <Card className="bg-card border border-border shadow-lg overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="p-4 rounded-xl bg-primary/10 shrink-0">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-foreground">
                  Game Documentation
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Read the complete guide for the current season, including technical specs and rules.
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary text-negative-foreground hover:bg-primary/90 shadow-md px-8 shrink-0"
            >
              <a href={docPath} target="_blank" rel="noopener noreferrer">
                Open Docs
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
      )}

    </div>
  );
}