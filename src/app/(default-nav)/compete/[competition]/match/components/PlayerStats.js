import React from "react";

const WinnerBadge = () => (
  <span className="inline-flex items-center gap-1 ml-2 bg-yellow-400 text-yellow-900 font-semibold px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wide">
    Winner
  </span>
);

const YouBadge = () => (
  <span className="inline-flex items-center gap-1 ml-2 bg-gray-500 text-white font-semibold px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wide">
    You
  </span>
);

function Stat({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-wide text-gray-500">
        {label}
      </span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

export default function PlayerStats({
  currentMatchStateIndex,
  matchStates,
  teamOne = undefined,
  teamTwo = undefined,
  result,
  selfTeam = undefined,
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

  const teamOneLabel = teamOne ? `${teamOne} (White)` : "Team 1 (White)";
  const teamTwoLabel = teamTwo ? `${teamTwo} (Black)` : "Team 2 (Black)";

  return (
    <div className="player-stats w-full max-w-xl rounded-xl border border-gray-700 bg-neutral-900 text-gray-100 p-5">
      <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
        Chicken Game
      </h2>
      <p className="text-xs text-gray-500 mb-4 uppercase tracking-wide">
        Match Stats
      </p>

      <div className="flex flex-col gap-4">
        <div className="rounded-lg bg-neutral-800 p-3.5">
          <div className="flex items-center mb-2">
            <span className="h-3.5 w-3.5 rounded-full bg-white mr-2" />
            <span className="font-semibold text-base text-gray-100">
              {teamOneLabel}
            </span>
            {selfTeam === 0 && <YouBadge />}
            {result === 0 && <WinnerBadge />}
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-1 text-xs">
            <Stat label="Eggs laid" value={a_eggs_laid} />
            <Stat label="Turds left" value={a_turds_left} />
            <Stat label="Time left" value={`${a_time_left.toFixed(2)}s`} />
            <Stat label="Moves left" value={a_moves_left} />
          </div>
        </div>

        <div className="rounded-lg bg-neutral-800 p-3.5">
          <div className="flex items-center mb-2">
            <span className="relative h-3.5 w-3.5 rounded-full bg-gray-950 mr-2 border border-white" />
            <span className="font-semibold text-base text-gray-300">
              {teamTwoLabel}
            </span>
            {selfTeam === 1 && <YouBadge />}
            {result === 1 && <WinnerBadge />}
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-1 text-xs">
            <Stat label="Eggs laid" value={b_eggs_laid} />
            <Stat label="Turds left" value={b_turds_left} />
            <Stat label="Time left" value={`${b_time_left.toFixed(2)}s`} />
            <Stat label="Moves left" value={b_moves_left} />
          </div>
        </div>

        <div className="mt-1 text-xs border-t border-gray-700 pt-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 uppercase tracking-wide">Turn</span>
            <span className="font-medium text-gray-200">
              {a_to_play ? teamOneLabel : teamTwoLabel}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-gray-500 uppercase tracking-wide">
              Last action
            </span>
            <span className="text-right text-gray-200">{left_behind}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
