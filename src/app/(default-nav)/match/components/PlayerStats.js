import React, { useEffect } from 'react';

export default function PlayerStats({ teamOne, teamTwo, currentMatchStateIndex, matchStates }) {
  const currentMatchState = matchStates ? matchStates[currentMatchStateIndex] : null;
  
  if (!currentMatchState) {
    return <div>Loading Player Stats...</div>;
  }
  console.log(currentMatchState);
  const { a_apples_eaten, b_apples_eaten, a_length, b_length, a_to_play, time_a, time_b } = currentMatchState;
  console.log(time_a, time_b)

  return (
    <div className="player-stats p-4 border rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Player Stats</h2>
      <div className="flex flex-col gap-2">
        <div>
          <strong><span className='text-green-400'>{teamOne}</span>:</strong> 
          <span> Apples Eaten: {a_apples_eaten}, Length: {a_length}</span>
        </div>
        <div>
          <strong><span className='text-blue-400'>{teamTwo}</span>:</strong> 
          <span> Apples Eaten: {b_apples_eaten}, Length: {b_length}</span>
        </div>
        <div>
          <strong>Turn:</strong> {a_to_play ? <span className='text-green-400'>{teamOne}</span> : <span className='text-blue-400'>{teamTwo}</span>}
        </div>
        <div className="flex flex-row justify-between">
            <div className="space-x-2 flex flex-col"> 
              <strong>Player A Time:</strong>
              <span>{time_a.toFixed(2)}</span>
            </div>
            <div className="space-x-2"> 
              <strong>Player B Time:</strong>
              <span>{time_b.toFixed(2)}</span>
            </div>
        </div>
      </div>
    </div>
  );
}
