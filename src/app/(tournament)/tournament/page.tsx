import { BracketContainer } from "./components/BracketContainer";
import { BracketProvider } from "./useBracket";

export default function TournamentPage() {
  return (
    <BracketProvider>
    <div className="w-full h-full backdrop-brightness-75">
      <BracketContainer transformComponentProps={{
        wrapperStyle: {
          width: '100%'
        }
      }} />
    </div>
    </BracketProvider>
  );
}
