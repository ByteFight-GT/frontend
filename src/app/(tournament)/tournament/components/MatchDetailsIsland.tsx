"use client";

import React from 'react';
import { useCollapse } from 'react-collapsed';
import { ChevronDownIcon } from 'lucide-react';
import { useBracket } from '../useBracket';
import { MatchGameSlot } from './MatchGameSlot';
import { getDisplayedWins } from '../utils';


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

  const [displayedTeam1Wins, displayedTeam2Wins] = currentlyViewedMatch? 
    getDisplayedWins(currentlyViewedMatch, currentProgress)
  : // else:
    [0, 0];

  // Memoize game slot callbacks to prevent re-rendering slots unnecessarily
  const gameSlotCallbacks = React.useMemo(() => {
    if (!currentlyViewedMatch) return {};
    
    const callbacks: Record<number, () => void> = {};
    for (let i = 1; i <= (currentlyViewedMatch.seriesLength ?? 0); i++) {
      callbacks[i] = () => setUnveiledGameCount(currentlyViewedMatch.matchId, i);
    }
    return callbacks;
  }, [currentlyViewedMatch, setUnveiledGameCount]);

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
                <span className="ellipsis font-bold text-[hsl(var(--team-blue-color))]">
                  {currentlyViewedMatch.teamOneName ?? "BYE"}
                </span>

                <span className="mdi-score-value">
                  {displayedTeam1Wins} - {displayedTeam2Wins}
                </span>

                <span className="ellipsis font-bold text-right text-[hsl(var(--team-green-color))]">
                  {currentlyViewedMatch.teamTwoName ?? "BYE"}
                </span>
              </div>


              <div className="flex gap-4 mt-4">
                {Array.from({ length: Math.max(0, currentlyViewedMatch.seriesLength ?? 0) }, (_, i) => (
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
