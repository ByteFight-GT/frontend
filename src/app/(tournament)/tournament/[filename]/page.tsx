import { notFound } from "next/navigation";
import { BracketContainer } from "./components/BracketContainer";
import { BracketProvider } from "../useBracket";
import { loadTournamentData } from "../tournamentDataLoader";

type TournamentPageByIdProps = {
  params: Promise<{
    filename: string;
  }>;
};

export default async function TournamentPageById({ params }: TournamentPageByIdProps) {
  const { filename } = await params;

  let tournamentData;
  try {
    tournamentData = await loadTournamentData(filename);
  } catch {
    notFound();
  }

  return (
    <BracketProvider tournamentData={tournamentData}>
      <BracketContainer />
    </BracketProvider>
  );
}
