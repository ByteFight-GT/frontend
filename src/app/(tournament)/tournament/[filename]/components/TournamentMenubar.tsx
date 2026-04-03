"use client";

import React from 'react';
import { useBracket, useBracketUI, useBracketGameState } from '../../useBracket';
import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const TournamentMenubar = () => {
  const { tournament, matches } = useBracket();
  const { whichBracket, setWhichBracket } = useBracketUI();
  const { setUnveiledMapping } = useBracketGameState();

  const handleShowAll = React.useCallback(() => {
    const fullyUncovered: Record<number, number> = {};

    for (const match of matches) {
      fullyUncovered[match.matchId] = match.games.length;
    }

    setUnveiledMapping(fullyUncovered);
  }, [matches, setUnveiledMapping]);

  const handleHideAll = React.useCallback(() => {
    const baselineVisible: Record<number, number> = {};

    for (const match of matches) {
      if (match.bracketType === "WINNERS" && match.roundNumber === 0) {
        baselineVisible[match.matchId] = 0;
      }
    }

    setUnveiledMapping(baselineVisible);
  }, [matches, setUnveiledMapping]);

  // now released - show all on init since no more spoilers
  React.useEffect(handleShowAll, [handleShowAll]);

  return (
    <div className='tournament-menubar'>
      <div className='tournament-menubar-info'>
        <span className='tournament-title mr-2'>{tournament.name}</span>
      </div>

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
          Lower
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
