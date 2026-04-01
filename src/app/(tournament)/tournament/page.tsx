import { BracketContainer } from "./components/BracketContainer";
import { BracketProvider } from "./useBracket";

export default function TournamentPage() {

  return (
    <BracketProvider>
      <BracketContainer />
    </BracketProvider>
  );
}
