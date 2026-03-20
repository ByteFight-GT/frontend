"use client";

import React from 'react';
import { useBracket, useBracketUI, useBracketGameState } from '../useBracket';
import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const TournamentMenubar = () => {
  const { tournament, matches } = useBracket();
  const { whichBracket, setWhichBracket } = useBracketUI();
  const { setUncoveredMatchIds } = useBracketGameState();

  const handleShowAll = React.useCallback(() => {
    const fullyUncovered: Record<number, number> = {};

    for (const match of matches) {
      fullyUncovered[match.matchId] = match.teamOneSeriesWins + match.teamTwoSeriesWins;
    }

    setUncoveredMatchIds(fullyUncovered);
  }, [matches, setUncoveredMatchIds]);

  const handleHideAll = React.useCallback(() => {
    const baselineVisible: Record<number, number> = {};

    for (const match of matches) {
      if (match.bracketType === "WINNERS" && match.roundNumber === 0) {
        baselineVisible[match.matchId] = 0;
      }
    }

    setUncoveredMatchIds(baselineVisible);
  }, [matches, setUncoveredMatchIds]);

  return (
    <div className='tournament-menubar'>
      <div className='tournament-menubar-info'>
        <span className='tournament-title mr-2'>{tournament.name}</span>
        <span className='tournament-pill'>Teams: {tournament.bracketSize}</span>
        <span className='tournament-pill'>Matches: {matches.length}</span>
      </div>

      <div className='vert-divider' />

      <div className="bracket-tabs-container">
        <Button
        size='sm'
        variant={whichBracket === "upper"? "default" : "outline"}
        onClick={() => setWhichBracket("upper")}>
          Upper
        </Button>
        <Button
        size='sm'
        variant={whichBracket === "lower"? "default" : "outline"}
        onClick={() => setWhichBracket("lower")}>
          Lower Bracket
        </Button>
        <Button
        size='sm'
        variant={whichBracket === "grandfinals"? "default" : "outline"}
        onClick={() => setWhichBracket("grandfinals")}>
          Grands
        </Button>
        <Button variant="outline" size="iconsm" onClick={handleShowAll}>
          <EyeIcon />
        </Button>
        <Button variant="outline" size="iconsm" onClick={handleHideAll}>
          <EyeClosedIcon />
        </Button>
      </div>
    </div>
  );
};
