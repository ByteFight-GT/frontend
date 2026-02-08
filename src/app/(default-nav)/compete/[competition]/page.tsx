import { getCompetitionBySlug } from "@/api/bytefight";


type SCPOverviewProps = {
  params: { competition: string; subpage?: string };
};

export default async function SCPOverview({ params }: SCPOverviewProps) {
  const { competition } = await params;

  const competitionData = await getCompetitionBySlug(competition);

  console.log(competitionData);

  return (
    <div>
      <h1>{competitionData.name}</h1>
      <div
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold"
        dangerouslySetInnerHTML={{ __html: competitionData.description ?? "" }}
      />
    </div>
  );
}
