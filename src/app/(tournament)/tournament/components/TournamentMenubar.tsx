"use client";

import React from 'react';
import { useBracket } from '../useBracket';
import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const TournamentMenubar = () => {
  const {
    whichBracket,
    setWhichBracket,
    tournament,
    matches,
    setUncoveredMatchIds,
  } = useBracket();

  const handleShowAll = React.useCallback(() => {
    setUncoveredMatchIds(new Set(matches.map((match) => match.matchId)));
  }, [matches, setUncoveredMatchIds]);

  const handleHideAll = React.useCallback(() => {
    setUncoveredMatchIds(new Set<number>());
  }, [setUncoveredMatchIds]);

  return (
    <div className='tournament-menubar'>
      <div className='tournament-menubar-info'>
        <span className='tournament-title mr-2'>{tournament.name}</span>
        <span className='tournament-pill'>Teams: {tournament.maxTeams}</span>
        <span className='tournament-pill'>Matches: {matches.length}</span>
      </div>

      <div className='vert-divider' />

      <div className="bracket-tabs-container">
        <Button
        size='sm'
        variant={whichBracket === "upper"? "default" : "outline"}
        onClick={() => setWhichBracket("upper")}>
          Upper Bracket
        </Button>
        <Button
        size='sm'
        variant={whichBracket === "lower"? "default" : "outline"}
        onClick={() => setWhichBracket("lower")}>
          Lower Bracket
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
