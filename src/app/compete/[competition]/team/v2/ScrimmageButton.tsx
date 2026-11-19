"use client";

import React from "react";
import { SwordsIcon } from "lucide-react";
import { toast } from "sonner";

import {
  Button, ButtonProps, Input, InputLabel,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Dialog,
  DialogTrigger,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

import { createGameMatch } from "@/api/bytefight";
import { CreateMatchDto, PublicTeamDto, SelfTeamDto } from "@/api/model";
import { ApiError } from "@/app/types/api-error";


type SideSelection = "A" | "B";

interface ScrimmageButtonProps {
  myTeam: SelfTeamDto | null;
  /** (claude wtf) only needs the uuid + competition, so leaderboard rows can pass a minimal object */
  team: Pick<PublicTeamDto | SelfTeamDto, "uuid" | "competition">;
  noButtonText?: boolean;
  variant?: ButtonProps["variant"];
  className?: string;
}
export function ScrimmageButton({
  myTeam,
  team,
  noButtonText,
  variant,
  className,
}: ScrimmageButtonProps) {
  const competition = team.competition;

  const isSelf = myTeam?.uuid === team.uuid;
  const [error, setError] = React.useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);

  // States for match settings
  const [selectedMap, setSelectedMap] = React.useState<string | null>(null);
  const [numScrimmages, setNumScrimmages] = React.useState<number>(1);
  const [sideSelection, setSideSelection] = React.useState<SideSelection>("A");

  const configuredMaps = React.useMemo(() => {
    if (!competition.settings || typeof competition.settings !== "object") {
      return [];
    }

    const maybeMaps = (competition.settings as { maps?: unknown }).maps;
    if (!Array.isArray(maybeMaps)) {
      return [];
    }
    return maybeMaps.filter(
      (mapName): mapName is string =>
        typeof mapName === "string" && mapName.length > 0,
    );
  }, [competition.settings]);

  const handleCancel = () => {
    setError(null);
    setIsDialogOpen(false);
    setSelectedMap(null);
    setSideSelection("A");
    setNumScrimmages(1);
  };

  const handleSubmit = async () => {
    if (configuredMaps.length > 0 && !selectedMap) {
      setError("Please select a map.");
      return;
    }
    if (!myTeam) {
      setError("You must be on a team to submit a scrimmage.");
      return;
    }

    setIsUploading(true);
    setError(null);

    const getErrorMessage = (e: unknown, index: number) => {
      if (e instanceof ApiError) {
        const message =
          typeof e.problem?.message === "string"
            ? e.problem.message
            : typeof e.problem?.detail === "string"
              ? e.problem.detail
              : undefined;

        if (message) {
          return message;
        }
      }

      return `Submission ${index + 1} failed`;
    };

    const playAsTeamA = sideSelection === "A";

    const finalTeamAUuid = playAsTeamA ? myTeam.uuid : team.uuid;
    const finalTeamBUuid = playAsTeamA ? team.uuid : myTeam.uuid;

    const data: CreateMatchDto = {
      competitionSlug: competition.slug,
      ladder: "scrimmage",
      teamAUuid: finalTeamAUuid,
      teamBUuid: finalTeamBUuid,
      count: numScrimmages,
      matchSettings: {
        map:
          configuredMaps.length > 0
            ? selectedMap === "RANDOM"
              ? null
              : selectedMap
            : null,
      },
    };

    try {
      const result = await createGameMatch(data);

      setIsDialogOpen(false);

      const scheduledCount = Array.isArray(result) ? result.length : 1;
      if (scheduledCount < numScrimmages) {
        toast.warning(
          `Scheduled ${scheduledCount} of ${numScrimmages} scrimmage${
            numScrimmages === 1 ? "" : "s"
          } (rate limited)`,
        );
      } else {
        toast.success(
          `Successfully submitted ${numScrimmages} scrimmage${
            numScrimmages === 1 ? "" : "s"
          }`,
        );
      }
    } catch (e) {
      setError(getErrorMessage(e, 0));
    }

    setIsUploading(false);
  };

  return (
    <>
      {myTeam && (
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (open) {
              setError(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              variant={variant}
              size={noButtonText ? "icon" : "default"}
              className={className}
              onClick={() => {
                setError(null);
                setIsDialogOpen(true);
              }}
              tooltip={competition.allowCreateUserMatch ? undefined : "Scrimmages are disabled"}
              disabled={!competition.allowCreateUserMatch}
            >
              <SwordsIcon className={noButtonText ? "" : "mr-2 h-4 w-4"} />
              {!noButtonText && (isSelf ? "Self Scrimmage" : "Scrimmage")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Scrimmage</DialogTitle>
              <DialogDescription>
                Submit a scrimmage against {isSelf ? "yourself" : "an opponent"}
              </DialogDescription>
            </DialogHeader>

            {/* Side Selection */}
            {!isSelf && (
              <div className="flex flex-col gap-2">
                <InputLabel>Select Side</InputLabel>
                <div className="flex gap-2">
                  <Button
                    variant={sideSelection === "A" ? "default" : "outline"}
                    onClick={() => setSideSelection("A")}
                    className="flex-1"
                  >
                    Team A
                  </Button>
                  <Button
                    variant={sideSelection === "B" ? "default" : "outline"}
                    onClick={() => setSideSelection("B")}
                    className="flex-1"
                  >
                    Team B
                  </Button>
                </div>
              </div>
            )}

            {configuredMaps.length > 0 && (
              <div className="flex flex-col gap-2">
                <InputLabel>Map</InputLabel>
                <Select
                  value={selectedMap || ""}
                  onValueChange={setSelectedMap}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a map" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RANDOM">Random</SelectItem>
                    <SelectGroup>
                      {configuredMaps.map((mapName) => (
                        <SelectItem key={mapName} value={mapName}>
                          {mapName.replaceAll("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Number of Scrimmages */}
            <div className="flex flex-col gap-2">
              <Input
                label="Number of Scrimmages"
                type="number"
                value={numScrimmages}
                onChange={(e) =>
                  setNumScrimmages(Math.max(1, Number(e.target.value) || 1))
                }
                min={1}
                max={10}
                className="w-full"
              />
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}

            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button variant={"outline"} onClick={handleCancel}>
                  Cancel
                </Button>
                <Button disabled={isUploading} onClick={handleSubmit}>
                  {isUploading ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
