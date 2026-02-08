// app/compete/[competition]/layout.tsx
import { GenericPage } from "@/components/generic-page";
import { SCPWindow } from "./components/SCPWindow";
import { getCompetitionBySlug } from "@/api/bytefight";
import './layout.css';

type SCPLayoutProps = {
  children: React.ReactNode;
  params: { competition: string; subpage?: string };
};

export default async function SCPLayout({ children, params }: SCPLayoutProps) {
  const { competition, subpage } = params;

  // Fetch competition data on the server
  const competitionData = await getCompetitionBySlug(competition);

  return (
    <GenericPage variant="wide" titleEle={`${competitionData.name} - ${subpage ?? 'Overview'}`}>
      <SCPWindow competition={competition} >
          {children}
      </SCPWindow>
    </GenericPage>
  );
}
