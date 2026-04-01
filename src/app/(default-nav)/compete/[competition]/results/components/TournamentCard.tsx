"use client";

import React from 'react';
import "./TournamentCard.css";

type TournamentCardProps = {
  name: string;
  dateString: string;
  tournamentId: string;
  available: boolean;
};

export const TournamentCard = (props: TournamentCardProps) => {
  const formattedDate = new Date(props.dateString).toLocaleDateString();

  return (
    <div className='TournamentCard'>
      <div>
        <h2>{props.name}</h2>
        <p>{formattedDate}</p>
      </div>

      <button
        type='button'
        className='TournamentCard-button'
        disabled={!props.available}
      >
        Tournament Page
      </button>
    </div>
  );
};
