"use client";

import React from 'react';
import { useCollapse } from 'react-collapsed';
import { ChevronDownIcon } from 'lucide-react';
import { useBracket } from '../useBracket';
import type { TeamSlot } from '../types';
import { EloDisplay } from '@/components/elo-display';

const getTeamName = (team: TeamSlot) => {
  if (team === null) return 'BYE';
  return team.teamName;
};

export const MatchDetailsIsland = () => {
  const { currentlyViewedMatch } = useBracket();
  const [isExpanded, setIsExpanded] = React.useState(true);
  const { getCollapseProps, getToggleProps } = useCollapse({
    isExpanded,
    duration: 100,
  });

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
                    {getTeamName(currentlyViewedMatch.teams[0] ?? null)}
                  </span>
                </div>

                <span className="mdi-score-value">
                  {(currentlyViewedMatch.teamWins[0] ?? 0)} - {(currentlyViewedMatch.teamWins[1] ?? 0)}
                </span>

                <div className='mdi-team-title justify-end'>
                  <span className="ellipsis font-bold text-[hsl(var(--team-green-color))]">
                    {getTeamName(currentlyViewedMatch.teams[1] ?? null)}
                  </span>
                  <EloDisplay value={777} />
                </div>
              </div>


              <div className="flex gap-4 mt-4">
                {Array.from({ length: Math.max(0, currentlyViewedMatch.bestOf ?? 0) }, (_, i) => (
                  <div key={i + 1} className="mdi-game-slot">
                    <div className="font-semibold">Game {i + 1}</div>
                    <div className="text-muted-foreground">Details placeholder</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-sm text-muted-foreground">No match in progress.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
