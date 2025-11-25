"use client";

import React, { useEffect, useState } from "react";
import Game from "./Game";
import Selector from "./Selector";
import Navigation from "./Navigation";
import PlayerStats from "./PlayerStats";
import { processData } from "../replay/process_replay";
import { getCurrentTeam, getGameMatchByUuid, getGameMatchLogsByGameMatchUuid } from "@/api/bytefight";

function getResultString(gameMatch, gameMatchResult) {
  // Win reason possible options: EGGS_LAID, BLOCKING_END, TIMEOUT, INVALID_TURN, CODE_CRASH, MEMORY_ERROR, FAILED_INIT
  // give response to the user based on the win reason
  if(gameMatchResult.result === 0) {
    if(gameMatchResult.win_reason === "EGGS_LAID") {
      return `${gameMatch.teamOneName} won because they laid more eggs than ${gameMatch.teamTwoName}!`;
    } else if(gameMatchResult.win_reason === "BLOCKING_END") {
      return `${gameMatch.teamOneName} won because they had more eggs after a block than ${gameMatch.teamTwoName}!`;
    } else if(gameMatchResult.win_reason === "TIMEOUT") {
      return `${gameMatch.teamOneName} won because ${gameMatch.teamTwoName} timed out!`;
    } else if(gameMatchResult.win_reason === "INVALID_TURN") {
      return `${gameMatch.teamOneName} won because ${gameMatch.teamTwoName} made an invalid turn!`;
    } else if(gameMatchResult.win_reason === "CODE_CRASH") {
      return `${gameMatch.teamOneName} won because ${gameMatch.teamTwoName} crashed their code!`;
    } else if(gameMatchResult.win_reason === "MEMORY_ERROR") {
      return `${gameMatch.teamOneName} won because ${gameMatch.teamTwoName} caused a memory error!`;
    } else if(gameMatchResult.win_reason === "FAILED_INIT") {
      return `${gameMatch.teamOneName} won because ${gameMatch.teamTwoName} failed to initialize!`;
    } else {
      return "Error";
    }
    // return `${gameMatch.teamOneName} won because ${gameMatchResult.win_reason}!`;
  } else if(gameMatchResult.result === 1) {
    if(gameMatchResult.win_reason === "EGGS_LAID") {
      return `${gameMatch.teamTwoName} won because they laid more eggs than ${gameMatch.teamOneName}!`;
    } else if(gameMatchResult.win_reason === "BLOCKING_END") {
      return `${gameMatch.teamTwoName} won because they had more eggs after a block than ${gameMatch.teamOneName}!`;
    } else if(gameMatchResult.win_reason === "TIMEOUT") {
      return `${gameMatch.teamTwoName} won because ${gameMatch.teamOneName} timed out!`;
    } else if(gameMatchResult.win_reason === "INVALID_TURN") {
      return `${gameMatch.teamTwoName} won because ${gameMatch.teamOneName} made an invalid turn!`;
    } else if(gameMatchResult.win_reason === "CODE_CRASH") {
      return `${gameMatch.teamTwoName} won because ${gameMatch.teamOneName} crashed their code!`;
    } else if(gameMatchResult.win_reason === "MEMORY_ERROR") {
      return `${gameMatch.teamTwoName} won because ${gameMatch.teamOneName} caused a memory error!`;
    } else if(gameMatchResult.win_reason === "FAILED_INIT") {
      return `${gameMatch.teamTwoName} won because ${gameMatch.teamOneName} failed to initialize!`;
    } else {
      return "Error";
    }
  } else if(gameMatchResult.result === 2) {
    return `Tie!`
  } else {
    return "Error"
  }
}

export default function Renderer({
  matchStatus: queryMatchStatus,
  matchUuid: incomingMatchUuid = null,
  showSelector = true,
  sampleData = null,
  playerASkin = "chicken_oslo",
  playerBSkin = "chicken_oslo",
}) {
  useEffect(() => {
    if (incomingMatchUuid) {
      setMatchUuid(incomingMatchUuid);
    }
  }, [incomingMatchUuid]);

  useEffect(() => {
    if (queryMatchStatus) {
      setMatchStatus(queryMatchStatus);
    }
  }, [queryMatchStatus]);

  const [matchStatus, setMatchStatus] = useState(queryMatchStatus);
  const [currentMatchStateIndex, setCurrentMatchStateIndex] = useState(0);
  const [validationMatch, setValidationMatch] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(200);
  const [matchStates, setMatchStates] = useState(null);
  const [matchUuid, setMatchUuid] = useState(incomingMatchUuid);
  const [gameMatch, setGameMatch] = useState(null);
  const [gameMatchResult, setGameMatchResult] = useState(null);
  const [myTeam, setMyTeam] = useState(null);

  const handleBack = () => {
    setCurrentMatchStateIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const handleForward = () => {
    setCurrentMatchStateIndex((prevIndex) =>
      Math.min(prevIndex + 1, matchStates.length - 1)
    );
  };

  const handleInputChange = (event) => {
    let value = event.target.value;

    if (value === "") {
      setCurrentMatchStateIndex(0);
      return;
    }

    const parsedValue = parseInt(value, 10);

    if (
      !isNaN(parsedValue) &&
      parsedValue >= 0 &&
      parsedValue < matchStates.length
    ) {
      setCurrentMatchStateIndex(parsedValue);
    }
  };

  const togglePlay = () => {
    setIsPlaying((prevIsPlaying) => !prevIsPlaying);
  };

  const handleSpeedChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value)) {
      setPlaySpeed(value);
    }
  };

  useEffect(() => {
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
          const [data, gameMatch] = await Promise.all([
            getGameMatchLogsByGameMatchUuid(incomingMatchUuid),
            getGameMatchByUuid(incomingMatchUuid)
          ]);

          const myTeam = getCurrentTeam().catch(() => null);

          setMyTeam(myTeam);
          setGameMatch(gameMatch);

          if (data["matchLog"] == "Validation match, no game played") {
            setValidationMatch(true);
          } else {
            setValidationMatch(false);
            const matchLog = await JSON.parse(data["matchLog"]);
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
  }, [matchUuid, sampleData]);

  useEffect(() => {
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

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {showSelector && <Selector setMatchId={setMatchUuid} />}
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        <Game
          currentMatchStateIndex={currentMatchStateIndex}
          matchStates={matchStates}
          playerASkin={playerASkin}
          playerBSkin={playerBSkin}
        />
        <PlayerStats
          currentMatchStateIndex={currentMatchStateIndex}
          matchStates={matchStates}
          teamOne={gameMatch?.teamOneName || "..."}
          teamTwo={gameMatch?.teamTwoName || "..."}
          result={gameMatchResult && gameMatchResult.result}
          selfTeam={myTeam && ((myTeam.uuid == gameMatch.teamOneUuid) ? 0 : (myTeam.uuid == gameMatch.teamTwoUuid) ? 1 : null)}
        />
      </div>
      {validationMatch ? (
        <p className="text-red-500">
          This is a validation match. No gameplay data is available.
        </p>
      ) : (
        <Navigation
          onBack={handleBack}
          onForward={handleForward}
          onInputChange={handleInputChange}
          togglePlay={togglePlay}
          inputValue={currentMatchStateIndex}
          isPlaying={isPlaying}
          onSpeedChange={handleSpeedChange}
        />
      )}
      <p>
        Result: {validationMatch ? "Validation Match" : (gameMatch && gameMatchResult && getResultString(gameMatch, gameMatchResult))}
      </p>
    </div>
  );
}
