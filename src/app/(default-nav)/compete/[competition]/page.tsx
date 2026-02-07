import { getCompetitionBySlug } from "@/api/bytefight";
import React from "react";

export default async function SCPOverview({
  params,
}: {
  params: { competition: string };
}) {
  const competition = await getCompetitionBySlug(params.competition);

  console.log(competition);

  return (
    <div>
      <div
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold"
        dangerouslySetInnerHTML={{ __html: competition.description ?? "" }}
      />
    </div>
  );
}
