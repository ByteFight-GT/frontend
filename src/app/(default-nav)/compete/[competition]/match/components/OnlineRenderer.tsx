import { getPublicGameMatchFile } from "@/api/bytefight";
import { useEffect, useState } from "react";
import { GameRenderer } from "../renderer_bf2026/GameRenderer";
import "../renderer_bf2026/style.css"

export const OnlineRenderer = ({ matchUuid, slug }: { matchUuid: string; slug: string }) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatchData = async () => {
      try {
        // 1. Get the record containing the link
        const record = await getPublicGameMatchFile(matchUuid, slug);
        
        // 2. Extract the URI from the nested downloadLink object
        const fileUrl = record?.downloadLink?.uri;

        if (!fileUrl) {
          throw new Error("Download URI not found in API response");
        }

        // 3. Fetch the actual JSON match file
        const response = await fetch(fileUrl);
        if (!response.ok) throw new Error("Failed to download match file from storage");
        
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
  if (!data) return <div className="loading-state">Downloading match history...</div>;

  return <GameRenderer initialData={data} />;
};