"use client";

import React from "react";
import Link from "next/link";
import { useCompetition } from "../components/CompetitionProvider";
import { TournamentCard } from "./components/TournamentCard";

import TOURNAMENT_INDEX from "@/content/tournaments.json";
import { CitrusIcon } from "lucide-react";

export default function CompeteResults() {

  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const tournaments = TOURNAMENT_INDEX[competitionSlug] ?? [];

  const availableTournaments = tournaments.filter(t => t.filename);

  return (
    <div>
      <h1 className="text-xl font-bold">Competition Results</h1>
      <p className="text-secondary-foreground">
        Result brackets from official tournaments for this competition! See the full
        <Link href="../schedule"> schedule</Link> for details on upcoming tournaments.
      </p>

      <br />

      <div className="space-y-4">
        {availableTournaments.length === 0? (
          <div className="flex flex-col justify-center gap-2 py-4">
            <CitrusIcon className="text-4xl mx-auto text-primary" />
            <p className="text-muted-foreground text-center">
              No tournament results listed yet!
            </p>
          </div>
        ) : (
          availableTournaments.map(tournament => (
            <TournamentCard key={tournament.name} {...tournament} />
          ))
        )}
      </div>


    </div>
  );
}
