"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { TeamSlot, TournamentMatch } from '../types';

type MatchDetailsPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  match: TournamentMatch | null;
};

const getTeamName = (team: TeamSlot) => {
  if (team === null) return 'BYE';
  if (team === 'tbd') return 'TBD';
  return team.teamName;
};

const getWinnerName = (match: TournamentMatch, gameNumber?: number) => {
  const winnerIndex = match.winnerTeam ? match.winnerTeam - 1 : null;

  if (winnerIndex === null) {
    return gameNumber ? `Winner TBD (Game ${gameNumber})` : 'Winner TBD';
  }

  return getTeamName(match.teams[winnerIndex] ?? 'tbd');
};

export const MatchDetailsPopup = ({ open, onOpenChange, match }: MatchDetailsPopupProps) => {
  const gameList = match?.games ?? [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        {match ? (
          <>
            <DialogHeader>
              <DialogTitle>Match #{match.matchId}</DialogTitle>
              <DialogDescription>
                {match.bracketType} bracket • Round {match.roundNumber} • {match.state}
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-md border p-3">
              <h3 className="text-sm font-semibold mb-2">Teams and Score</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between rounded-md border px-3 py-2">
                  <span>{getTeamName(match.teams[0] ?? 'tbd')}</span>
                  <span className="font-semibold">{match.teamWins[0] ?? 0}</span>
                </div>
                <div className="flex items-center justify-between rounded-md border px-3 py-2">
                  <span>{getTeamName(match.teams[1] ?? 'tbd')}</span>
                  <span className="font-semibold">{match.teamWins[1] ?? 0}</span>
                </div>
              </div>
            </div>

            <h3 className="text-sm font-semibold mb-2">Games</h3>
            {gameList.length > 0 ? (
              <div className="space-y-2">
                {gameList.map((game) => (
                  <div
                    key={game.gameMatchUuid}
                    className="rounded-md border px-3 py-2 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Game {game.gameNumber}</span>
                      <span className="text-xs uppercase text-muted-foreground">
                        {game.gameMatchStatus}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-muted-foreground">
                      <span>Map: Placeholder map name</span>
                      <span>Winner: {getWinnerName(match, game.gameNumber)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-md border px-3 py-2 text-sm text-muted-foreground">
                No games have been scheduled yet.
              </div>
            )}
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};
