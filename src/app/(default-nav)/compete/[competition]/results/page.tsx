"use client";

import React from "react";
import Link from "next/link";
import { useCompetition } from "../components/CompetitionProvider";
import tournamentsData from "@/content/tournaments.json";
import { TournamentCard } from "./components/TournamentCard";

type TournamentItem = {
  name: string;
  date: string;
  fileName: string | null;
  available: boolean;
};

type TournamentMap = Record<string, TournamentItem[]>;

export default function CompeteResults() {

  //const competition = useCompetition();
  //const competitionSlug = competition.slug;
  const competitionSlug = "bf2026"; // TEMP
  const tournaments = (tournamentsData as TournamentMap)[competitionSlug] ?? [];

  return (
    <div>
      <h1>Competition Results</h1>
      <p>
        Result brackets from official tournaments for this competition! See the full
        <Link href="../schedule"> schedule</Link> for details on upcoming tournaments.
      </p>

      <div className="mt-6 space-y-4">
        {tournaments.length === 0 ? (
          <p className="text-muted-foreground">No tournament results are listed yet.</p>
        ) : (
          tournaments.map((tournament) => (
            <TournamentCard
              key={tournament.name}
              name={tournament.name}
              dateString={tournament.date}
              tournamentId={tournament.fileName ?? tournament.name}
              available={tournament.available}
            />
          ))
        )}
      </div>


    </div>
  );
}
