"use client";

import React from "react";
import Game from "./Game";
import Selector from "./Selector";
import { processData } from "../replay/process_replay";
import {
  getMyCompetitionTeam,
  getGameMatchByUuid,
  getPublicGameMatchFile,
} from "@/api/bytefight";
import { OnePlayerStats } from "./OnePlayerStats";
import { GameNavigator } from "./GameNavigator";
import { useCompetition } from "../../components/CompetitionProvider";

/**
 * @typedef {Object} RendererProps
 * @property {string | null | undefined} [matchStatus]
 * @property {string | null | undefined} [matchUuid]
 * @property {boolean} [showSelector]
 * @property {any} [sampleData]
 * @property {string} [playerASkin]
 * @property {string} [playerBSkin]
 * @property {string} [matchLogSlug]
 */

function getResultString(gameMatch, gameMatchResult) {
  // Win reason possible options: EGGS_LAID, BLOCKING_END, TIMEOUT, INVALID_TURN, CODE_CRASH, MEMORY_ERROR, FAILED_INIT
  // give response to the user based on the win reason
  if (gameMatchResult.result === 0) {
    if (gameMatchResult.win_reason === "EGGS_LAID") {
      return `${gameMatch.teamAName} won because they laid more eggs than ${gameMatch.teamBName}!`;
    } else if (gameMatchResult.win_reason === "BLOCKING_END") {
      return `${gameMatch.teamAName} won because they had more eggs after a block than ${gameMatch.teamBName}!`;
    } else if (gameMatchResult.win_reason === "TIMEOUT") {
      return `${gameMatch.teamAName} won because ${gameMatch.teamBName} timed out!`;
    } else if (gameMatchResult.win_reason === "INVALID_TURN") {
      return `${gameMatch.teamAName} won because ${gameMatch.teamBName} made an invalid turn!`;
    } else if (gameMatchResult.win_reason === "CODE_CRASH") {
      return `${gameMatch.teamAName} won because ${gameMatch.teamBName} crashed their code!`;
    } else if (gameMatchResult.win_reason === "MEMORY_ERROR") {
      return `${gameMatch.teamAName} won because ${gameMatch.teamBName} caused a memory error!`;
    } else if (gameMatchResult.win_reason === "FAILED_INIT") {
      return `${gameMatch.teamAName} won because ${gameMatch.teamBName} failed to initialize!`;
    } else {
      return "Error";
    }
    // return `${gameMatch.teamAName} won because ${gameMatchResult.win_reason}!`;
  } else if (gameMatchResult.result === 1) {
    if (gameMatchResult.win_reason === "EGGS_LAID") {
      return `${gameMatch.teamBName} won because they laid more eggs than ${gameMatch.teamAName}!`;
    } else if (gameMatchResult.win_reason === "BLOCKING_END") {
      return `${gameMatch.teamBName} won because they had more eggs after a block than ${gameMatch.teamAName}!`;
    } else if (gameMatchResult.win_reason === "TIMEOUT") {
      return `${gameMatch.teamBName} won because ${gameMatch.teamAName} timed out!`;
    } else if (gameMatchResult.win_reason === "INVALID_TURN") {
      return `${gameMatch.teamBName} won because ${gameMatch.teamAName} made an invalid turn!`;
    } else if (gameMatchResult.win_reason === "CODE_CRASH") {
      return `${gameMatch.teamBName} won because ${gameMatch.teamAName} crashed their code!`;
    } else if (gameMatchResult.win_reason === "MEMORY_ERROR") {
      return `${gameMatch.teamBName} won because ${gameMatch.teamAName} caused a memory error!`;
    } else if (gameMatchResult.win_reason === "FAILED_INIT") {
      return `${gameMatch.teamBName} won because ${gameMatch.teamAName} failed to initialize!`;
    } else {
      return "Error";
    }
  } else if (gameMatchResult.result === 2) {
    return `Tie!`;
  } else {
    return "Error";
  }
}

/**
 * @param {RendererProps} props
 */
export default function Renderer({
  matchStatus: queryMatchStatus,
  matchUuid: incomingMatchUuid = null,
  showSelector = true,
  sampleData = null,
  playerASkin = "chicken_oslo",
  playerBSkin = "chicken_oslo",
  matchLogSlug = "match_log",
}) {
  React.useEffect(() => {
    if (incomingMatchUuid) {
      setMatchUuid(incomingMatchUuid);
    }
  }, [incomingMatchUuid]);

  React.useEffect(() => {
    if (queryMatchStatus) {
      setMatchStatus(queryMatchStatus);
    }
  }, [queryMatchStatus]);

  const competition = useCompetition();

  const [matchStatus, setMatchStatus] = React.useState(queryMatchStatus);
  void matchStatus; // TODO - use this? idk

  const [currentMatchStateIndex, setCurrentMatchStateIndex] = React.useState(0);
  const [validationMatch, setValidationMatch] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [playSpeed, setPlaySpeed] = React.useState(200);
  const [matchStates, setMatchStates] = React.useState(null);
  const [matchUuid, setMatchUuid] = React.useState(incomingMatchUuid);
  const [gameMatch, setGameMatch] = React.useState(null);
  const [gameMatchResult, setGameMatchResult] = React.useState(null);
  const [myTeam, setMyTeam] = React.useState(null);
  const [rawMatchLog, setRawMatchLog] = React.useState(null);

  const handleDownloadMatchJson = React.useCallback(() => {
    if (!rawMatchLog) return;

    const jsonString = JSON.stringify(rawMatchLog, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `match_${matchUuid || "sample"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
  }, [rawMatchLog, matchUuid]);

  const handleSetRound = React.useCallback(
    (round) => {
      if (round >= 0 && round < matchStates.length) {
        setCurrentMatchStateIndex(round);
      }
    },
    [matchStates],
  );

  const handleSpeedChange = (newSpeed) => {
    setPlaySpeed(newSpeed);
  };

  const handlePlayingChange = React.useCallback(
    (playing) => {
      if (playing && currentMatchStateIndex >= matchStates.length - 1) {
        // restart from beginning if clicking play at end
        setCurrentMatchStateIndex(0);
      }
      setIsPlaying(playing);
    },
    [currentMatchStateIndex, matchStates],
  );

  React.useEffect(() => {
    const fetchData = async () => {
      // If sample data is provided, use it instead of fetching from API
      if (sampleData) {
        try {
          setValidationMatch(false);
          const m = await processData(sampleData);
          setMatchStates(m.match_states);
        } catch (error) {
          console.error("Error processing sample data ", error);
        }
      } else if (incomingMatchUuid) {
        try {
          const [gameMatchFileData, gameMatch] = await Promise.all([
            getPublicGameMatchFile(incomingMatchUuid, matchLogSlug),
            getGameMatchByUuid(incomingMatchUuid),
          ]);

          const matchLog = await (
            await fetch(gameMatchFileData.downloadLink.uri)
          ).json();

          const myTeam = getMyCompetitionTeam(competition.slug).catch(
            () => null,
          );

          setMyTeam(myTeam);
          setGameMatch(gameMatch);

          if (matchLog == "Validation match, no game played") {
            setValidationMatch(true);
          } else {
            setValidationMatch(false);
            setRawMatchLog(matchLog);
            const m = await processData(matchLog);
            setGameMatchResult(m);
            setMatchStates(m.match_states);
          }
        } catch (error) {
          console.error("Error processing match data ", error);
        }
      }
    };
    setIsPlaying(false);
    setCurrentMatchStateIndex(0);
    fetchData();
  }, [incomingMatchUuid, matchUuid, sampleData]);

  React.useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentMatchStateIndex((prevIndex) => {
          if (matchStates && prevIndex < matchStates.length - 1) {
            return prevIndex + 1;
          }
          setIsPlaying(false);
          return prevIndex;
        });
      }, playSpeed);
    } else if (!isPlaying) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playSpeed, matchStates]);

  // quick controls.
  // left arrow = decrease round,
  // right arrow = increase round
  // space = toggle play/pause
  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === "ArrowLeft") {
        handleSetRound(currentMatchStateIndex - 1);
      } else if (event.code === "ArrowRight") {
        handleSetRound(currentMatchStateIndex + 1);
      } else if (event.code === "Space") {
        event.preventDefault(); // no scrolling!!!!!
        handlePlayingChange(!isPlaying);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentMatchStateIndex, handlePlayingChange, handleSetRound, isPlaying]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-2">
      {showSelector && <Selector setMatchId={setMatchUuid} />}

      <p className="w-full text-center font-mono">
        {validationMatch
          ? "(Validation Match)"
          : gameMatch &&
            gameMatchResult &&
            getResultString(gameMatch, gameMatchResult)}
      </p>

      <div className="renderer-grid">
        {/* left side: team 1, white */}
        <div className="-renderer-p1stats">
          <OnePlayerStats
            matchState={
              matchStates ? matchStates[currentMatchStateIndex] : null
            }
            isFirstMove={currentMatchStateIndex === 0}
            teamName={gameMatch?.teamAName || "Unnamed Team"}
            color="white"
            result={gameMatchResult && gameMatchResult.result}
            isMyself={myTeam && myTeam.uuid == gameMatch?.teamOneUuid}
          />
        </div>

        <div className="-renderer-game">
          <Game
            currentMatchStateIndex={currentMatchStateIndex}
            matchStates={matchStates}
            playerASkin={playerASkin}
            playerBSkin={playerBSkin}
          />

          {!validationMatch && (
            <GameNavigator
              setRound={handleSetRound}
              currRound={currentMatchStateIndex}
              maxRounds={matchStates?.length ?? 0}
              setSpeed={handleSpeedChange}
              currSpeed={playSpeed}
              setPlaying={handlePlayingChange}
              isPlaying={isPlaying}
            />
          )}
        </div>

        {/* right side: team 2, black */}
        <div className="-renderer-p2stats">
          <OnePlayerStats
            matchState={
              matchStates ? matchStates[currentMatchStateIndex] : null
            }
            isFirstMove={currentMatchStateIndex === 0}
            teamName={gameMatch?.teamBName || "Unnamed Team"}
            color="black"
            result={gameMatchResult && gameMatchResult.result}
            isMyself={myTeam && myTeam.uuid == gameMatch?.teamTwoUuid}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={handleDownloadMatchJson}
        disabled={!rawMatchLog}
        className="block mx-auto rounded border px-3 py-1 text-sm font-mono disabled:opacity-50"
      >
        Download match JSON
      </button>
    </div>
  );
}
