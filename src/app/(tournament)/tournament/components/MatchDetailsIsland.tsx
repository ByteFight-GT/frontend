"use client";

import React from 'react';
import { useCollapse } from 'react-collapsed';
import { ChevronDownIcon } from 'lucide-react';
import { useBracket } from '../useBracket';
import type { TournamentMatch } from '../types';
import { EloDisplay } from '@/components/elo-display';
import { MatchGameSlot } from './MatchGameSlot';

function getDisplayedWins(match: TournamentMatch, progress: number): [number, number] {
  const finalTeam1Wins = Math.max(0, Math.floor(match.teamWins[0] ?? 0));
  const finalTeam2Wins = Math.max(0, Math.floor(match.teamWins[1] ?? 0));
  const totalPlayedGames = finalTeam1Wins + finalTeam2Wins;

  if (totalPlayedGames <= 0 || progress <= 0) {
    return [0, 0];
  }

  const clampedProgress = Math.min(Math.floor(progress), totalPlayedGames);

  const capTeam1 = clampedProgress < totalPlayedGames && match.winnerTeam === 1
    ? Math.max(0, finalTeam1Wins - 1)
    : finalTeam1Wins;
  const capTeam2 = clampedProgress < totalPlayedGames && match.winnerTeam === 2
    ? Math.max(0, finalTeam2Wins - 1)
    : finalTeam2Wins;

  const minTeam1 = Math.max(0, clampedProgress - capTeam2);
  const maxTeam1 = Math.min(capTeam1, clampedProgress);

  const proportionalTeam1 = Math.round((clampedProgress * finalTeam1Wins) / totalPlayedGames);
  const displayedTeam1Wins = Math.min(maxTeam1, Math.max(minTeam1, proportionalTeam1));
  const displayedTeam2Wins = clampedProgress - displayedTeam1Wins;

  return [displayedTeam1Wins, displayedTeam2Wins];
}

export const MatchDetailsIsland = () => {
  const {
    currentlyViewedMatch,
    getUnveiledGameCount,
    setUnveiledGameCount,
  } = useBracket();
  const [isExpanded, setIsExpanded] = React.useState(true);
  const { getCollapseProps, getToggleProps } = useCollapse({
    isExpanded,
    duration: 100,
  });

  const currentProgress = currentlyViewedMatch
    ? getUnveiledGameCount(currentlyViewedMatch.matchId)
    : 0;

  const [displayedTeam1Wins, displayedTeam2Wins] = currentlyViewedMatch
    ? getDisplayedWins(currentlyViewedMatch, currentProgress)
    : [0, 0];

  // Memoize game slot callbacks to prevent re-rendering slots unnecessarily
  const gameSlotCallbacks = React.useMemo(() => {
    if (!currentlyViewedMatch) return {};
    
    const callbacks: Record<number, () => void> = {};
    for (let i = 1; i <= (currentlyViewedMatch.bestOf ?? 0); i++) {
      callbacks[i] = () => setUnveiledGameCount(currentlyViewedMatch.matchId, i);
    }
    return callbacks;
  }, [currentlyViewedMatch?.matchId, currentlyViewedMatch?.bestOf, setUnveiledGameCount]);

  return (
    <div className="mdi-shell">
      <section className="mdi-island">
        <div className="mdi-header">
          <h3 className="text-base font-semibold">Match Details</h3>
          <button
            type="button"
            {...getToggleProps({
              className: "mdi-toggle",
              onClick: () => setIsExpanded((prev) => !prev),
            })}
            aria-label={isExpanded ? "Collapse match details" : "Expand match details"}
          >
            <ChevronDownIcon className={`mdi-chevron ${isExpanded ? "is-expanded" : ""}`} />
          </button>
        </div>

        <div {...getCollapseProps({ className: "overflow-hidden" })}>
          {currentlyViewedMatch ? (
            <>
              <div className="mdi-score-row">
                <div className='mdi-team-title'>
                  <EloDisplay value={777} />
                  <span className="ellipsis font-bold text-[hsl(var(--team-blue-color))]">
                    {currentlyViewedMatch.teams[0]?.teamName ?? "BYE"}
                  </span>
                </div>

                <span className="mdi-score-value">
                  {displayedTeam1Wins} - {displayedTeam2Wins}
                </span>

                <div className='mdi-team-title justify-end'>
                  <span className="ellipsis font-bold text-[hsl(var(--team-green-color))]">
                    {currentlyViewedMatch.teams[1]?.teamName ?? "BYE"}
                  </span>
                  <EloDisplay value={777} />
                </div>
              </div>


              <div className="flex gap-4 mt-4">
                {Array.from({ length: Math.max(0, currentlyViewedMatch.bestOf ?? 0) }, (_, i) => (
                  <MatchGameSlot
                    key={i + 1}
                    gameNumber={i + 1}
                    currentProgress={currentProgress}
                    match={currentlyViewedMatch}
                    onClickNext={gameSlotCallbacks[i + 1] || (() => {})}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-sm text-muted-foreground text-center">No match in progress.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
