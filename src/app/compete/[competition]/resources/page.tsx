import React from "react";

import ResourceCard from "./components/ResourceCard";
import { getResources } from "./MAPPING";
import { CitrusIcon } from "lucide-react";
import Link from "next/link";
import { DISCORD_INVITE_URL } from "@/constants";


type CompeteResourcesProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteResources(props: CompeteResourcesProps) {

  const { competition } = await props.params;
  const resources = getResources(competition);

  return (
    <div>
      <h1 className="compete-subpage-header">
        Resources
      </h1>

      {resources.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-4">
          <CitrusIcon className="text-4xl mx-auto text-primary" />
          <p className="text-muted-foreground text-center">
            No resources published yet.
            <br />
            <i>NO ONE IS HERE TO HELP YOU.</i>
            <br />
            Except for the friendly people on our{" "}
            <Link href={DISCORD_INVITE_URL} className="underline" target="_blank" rel="noopener noreferrer">
              Discord
            </Link>
            {" "}:3
          </p>
        </div>
      ) : (
        <section className="space-y-4">
          {resources.map((resource) => (
            <ResourceCard key={resource.title} {...resource} />
          ))}
        </section>
      )}
    </div>
  );
}
