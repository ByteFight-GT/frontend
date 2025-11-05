import React, { useEffect } from "react";

export default function PlayerStats({
  currentMatchStateIndex,
  matchStates,
  teamOne = undefined,
  teamTwo = undefined,
}) {
  const currentMatchState = matchStates
    ? matchStates[currentMatchStateIndex]
    : null;

  if (!currentMatchState) {
    return <div>Loading Player Stats...</div>;
  }

  const gameState = currentMatchState.game_state;
  if (!gameState) {
    return <div>Loading Game State...</div>;
  }

  const {
    a_eggs_laid,
    b_eggs_laid,
    a_turds_left,
    b_turds_left,
    a_time_left,
    b_time_left,
    a_moves_left,
    b_moves_left,
    a_to_play,
    left_behind,
  } = gameState;

  return (
    <div className="player-stats p-4 border rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Chicken Game Stats</h2>
      <div className="flex flex-col gap-2">
        <div className="border-b pb-2">
          <strong className="text-green-600">
            {teamOne ? `${teamOne} (White)` : "Team 1 (White)"}:
          </strong>
          <div className="ml-4">
            <div>Eggs Laid: {a_eggs_laid}</div>
            <div>Turds Left: {a_turds_left}</div>
            <div>Time Left: {a_time_left.toFixed(2)}s</div>
            <div>Moves Left: {a_moves_left}</div>
          </div>
        </div>
        <div className="border-b pb-2">
          <strong className="text-blue-600">
            {teamTwo ? `${teamTwo} (Black)` : "Team 2 (Black)"}:
          </strong>
          <div className="ml-4">
            <div>Eggs Laid: {b_eggs_laid}</div>
            <div>Turds Left: {b_turds_left}</div>
            <div>Time Left: {b_time_left.toFixed(2)}s</div>
            <div>Moves Left: {b_moves_left}</div>
          </div>
        </div>
        <div>
          <strong>Turn:</strong>{" "}
          {a_to_play
            ? teamOne
              ? `${teamOne} (White)`
              : "Team 1 (White)"
            : teamTwo
              ? `${teamTwo} (Black)`
              : "Team 2 (Black)"}
        </div>
        <div>
          <strong>Last Action:</strong> {left_behind}
        </div>
      </div>
    </div>
  );
}
