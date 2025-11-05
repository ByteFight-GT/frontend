"use client";

import React, { useEffect, useState } from "react";
import Game from "./Game";
import Selector from "./Selector";
import Navigation from "./Navigation";
import PlayerStats from "./PlayerStats";
import { processData } from "../replay/process_replay";
import { getGameMatchLogsByGameMatchUuid } from "@/api/bytefight";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export default function Renderer({
  playerOrder: queryPlayerOrder,
  matchStatus: queryMatchStatus,
  matchUuid: incomingMatchUuid = null,
  showSelector = true,
  sampleData = null,
  playerASkin = "chicken_oslo",
  playerBSkin = "chicken_oslo",
  teamOne = undefined,
  teamTwo = undefined,
}) {
  useEffect(() => {
    if (incomingMatchUuid) {
      setMatchUuid(incomingMatchUuid);
    }
  }, [incomingMatchUuid]);

  useEffect(() => {
    if (playerOrder) {
      setPlayerOrder(playerOrder);
    }
  }, [queryPlayerOrder]);

  useEffect(() => {
    if (queryMatchStatus) {
      setMatchStatus(queryMatchStatus);
    }
  }, [queryMatchStatus]);

  const [matchStatus, setMatchStatus] = useState(queryMatchStatus);
  const [playerOrder, setPlayerOrder] = useState(queryPlayerOrder);
  const [currentMatchStateIndex, setCurrentMatchStateIndex] = useState(0);
  const [validationMatch, setValidationMatch] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(200);
  const [matchStates, setMatchStates] = useState(null);
  const [matchUuid, setMatchUuid] = useState(incomingMatchUuid);
  const [winReason, setWinReason] = useState(null);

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
          setWinReason(
            m.win_reason
              .replace(
                "Player A",
                teamOne ? `${teamOne} (White)` : "Team 1 (White)"
              )
              .replace(
                "Player B",
                teamTwo ? `${teamTwo} (Black)` : "Team 2 (Black)"
              )
          );
          setMatchStates(m.match_states);
        } catch (error) {
          console.error("Error processing sample data ", error);
        }
      } else if (incomingMatchUuid) {
        try {
          const data = await getGameMatchLogsByGameMatchUuid(incomingMatchUuid);

          if (data["matchLog"] == "Validation match, no game played") {
            setValidationMatch(true);
          } else {
            setValidationMatch(false);
            const matchLog = await JSON.parse(data["matchLog"]);
            const m = await processData(matchLog);
            setWinReason(
              m.win_reason
                .replace(
                  "Player A",
                  teamOne ? `${teamOne} (White)` : "Team 1 (White)"
                )
                .replace(
                  "Player B",
                  teamTwo ? `${teamTwo} (Black)` : "Team 2 (Black)"
                )
            );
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
      {playerOrder === "GREEN" ? (
        <p className="text-green-500">
          You are {teamOne ? `${teamOne} (White)` : "Team 1 (White)"}
        </p>
      ) : playerOrder === "BLUE" ? (
        <p className="text-blue-500">
          You are {teamTwo ? `${teamTwo} (Black)` : "Team 2 (Black)"}
        </p>
      ) : (
        <p>Player Order is not specified</p>
      )}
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
          teamOne={teamOne}
          teamTwo={teamTwo}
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
        Result: {matchStatus} because {winReason}
      </p>
    </div>
  );
}
