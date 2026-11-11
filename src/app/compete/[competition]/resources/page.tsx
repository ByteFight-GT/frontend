import React from "react";

import path from "path";
import { existsSync } from "fs";
import { BookIcon, FolderDown, PlaySquareIcon } from "lucide-react";

import ResourceCard from "./components/ResourceCard";
import { GOOGLE_DRIVE_URL, YOUTUBE_URL } from "@/constants";


type CompeteResourcesProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteResources(props: CompeteResourcesProps) {

  const { competition } = await props.params;

  const docPath = `/comps/${competition}/docs/resources/index.html`;
  const docsExist = existsSync(path.join(process.cwd(), "public", docPath));
  
  return (
    <div>
      <h1 className="compete-subpage-header">
        Resources
      </h1>

      <section className="space-y-4">
        <ResourceCard 
          icon={FolderDown}
          title="Client Downloads"
          description="Desktop client for locally testing your bots against each other!"
          linkText="Open Google Drive"
          href={GOOGLE_DRIVE_URL}
        />

        <ResourceCard 
          icon={PlaySquareIcon}
          title="YouTube Channel"
          description="Watch tutorials, stream VODs, and catch the latest match highlights."
          linkText="Open YouTube"
          href={YOUTUBE_URL}
        />

        {docsExist && (
          <ResourceCard 
            icon={BookIcon}
            title="Game Documentation"
            description="Read the complete guide for the current season, including technical specs and rules."
            linkText="Open Documentation"
            href={docPath}
          />
        )}
      </section>


    </div>
  );
}