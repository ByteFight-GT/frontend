"use client";

import { useCompetition } from "./components/CompetitionProvider";

export default function CompeteOverview() {
  const competitionData = useCompetition();

  return (
    <div>
      {/* <h1>{competitionData.name}</h1> */}
      <div
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold"
        dangerouslySetInnerHTML={{ __html: competitionData.description ?? "" }}
      />
    </div>
  );
}
