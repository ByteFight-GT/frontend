// app/compete/[competition]/layout.tsx
import { GenericPage } from "@/components/generic-page";
import { SCPWindow } from "./components/SCPWindow";
import { getCompetitionBySlug, getAllCompetitions } from "@/api/bytefight";
import { getSession } from "@/api/get";
import './layout.css';

type SCPLayoutProps = {
  children: React.ReactNode;
  params: { competition: string; subpage?: string };
};

export default async function SCPLayout({ children, params }: SCPLayoutProps) {
  const { competition, subpage } = await params;
  const session = await getSession();
  const competitions = await getAllCompetitions();

  const competitionMap = Object.fromEntries(
    competitions.map(c => [c.slug, c.name])
  );
 

  // Fetch competition data on the server
  const competitionData = await getCompetitionBySlug(competition);

  return (
    <GenericPage variant="wide" titleEle={`${competitionData.name} - ${subpage ?? 'Overview'}`}>
      <SCPWindow competition={competition} competitionMap={competitionMap} session={session} >
          {children}
          
      </SCPWindow>
    </GenericPage>
  );
}
