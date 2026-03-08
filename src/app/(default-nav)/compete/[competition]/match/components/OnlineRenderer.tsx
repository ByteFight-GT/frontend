import { getPublicGameMatchFile, getGameMatchByUuid } from "@/api/bytefight";
import { useEffect, useState } from "react";
import { GameRenderer } from "../renderer_bf2026/GameRenderer";
import "../renderer_bf2026/style.css";
import { GameMatchDto } from "@/api/model";

export const OnlineRenderer = ({
  matchUuid,
  slug,
}: {
  matchUuid: string;
  slug: string;
}) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<GameMatchDto | null>(null);

  useEffect(() => {
    const fetchMatchData = async () => {
      try {
        const matchMetadata = await getGameMatchByUuid(matchUuid);
        setMetadata(matchMetadata);
        const record = await getPublicGameMatchFile(matchUuid, slug);
        const fileUrl = record?.downloadLink?.uri;

        if (!fileUrl) {
          throw new Error("Download URI not found in API response");
        }

        const response = await fetch(fileUrl);
        if (!response.ok) {
          throw new Error("Failed to download match file from storage");
        }

        const jsonData = await response.json();
        setData(jsonData);
      } catch (err) {
        console.error("Renderer Error:", err);
        setError("Failed to load match data.");
      }
    };

    fetchMatchData();
  }, [matchUuid, slug]);

  if (error) return <div className="error-state">{error}</div>;
  if (!data) {
    return <div className="loading-state">Downloading match history...</div>;
  }

  return <GameRenderer initialData={data} player1Name={metadata !=  null ? metadata.teamAName : "Player 1"} player2Name={metadata !=  null ? metadata.teamAName : "Player 2"}/>;
};
