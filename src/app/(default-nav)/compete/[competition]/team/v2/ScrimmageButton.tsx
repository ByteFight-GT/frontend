"use client";

import React from "react";

import { Button, ButtonProps } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { SwordsIcon } from "lucide-react";
import { toast } from "sonner";
import { createGameMatch } from "@/api/bytefight";
import { CreateMatchDto } from "@/api/model";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { ApiError } from "@/app/types/api-error";
import { useCompetition } from "../../components/CompetitionProvider";
import TurnstileWidget from "@/components/turnstile-widget";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ScrimmageButtonProps {
  teamUuid?: string;
  noButtonText?: boolean;
  variant?: ButtonProps["variant"];
  isSelf: boolean;
  className?: string;
}

type SideSelection = "A" | "B";

export function ScrimmageButton({
  teamUuid,
  noButtonText,
  variant,
  isSelf,
  className,
}: ScrimmageButtonProps) {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const [error, setError] = React.useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);

  // States for match settings
  const [selectedMap, setSelectedMap] = React.useState<string | null>(null);
  const [numScrimmages, setNumScrimmages] = React.useState<number>(1);
  const [sideSelection, setSideSelection] = React.useState<SideSelection>("A");
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(
    null,
  );
  const configuredMaps = React.useMemo(() => {
    if (!competition.settings || typeof competition.settings !== "object") {
      return [];
    }

    const maybeMaps = (competition.settings as { maps?: unknown }).maps;
    if (!Array.isArray(maybeMaps)) {
      return [];
    }
    console.log("maybeMaps", maybeMaps);
    return maybeMaps.filter(
      (mapName): mapName is string =>
        typeof mapName === "string" && mapName.length > 0,
    );
  }, [competition.settings]);

  const teamStore = useTeamStore();

  if (!teamUuid) {
    teamUuid = teamStore.teams[competitionSlug].uuid?.toString();
  }

  const handleCancel = () => {
    setError(null);
    setIsDialogOpen(false);
    setSelectedMap(null);
    setSideSelection("A");
    setNumScrimmages(1);
    setTurnstileToken(null);
  };

  const handleSubmit = async () => {
    if (!teamStore.teams) {
      setError("Please ensure you have a team.");
      return;
    }
    if (configuredMaps.length > 0 && !selectedMap) {
      setError("Please select a map.");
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

    const myTeamUuid = teamStore.teams[competitionSlug].uuid?.toString();

    const playAsTeamA = sideSelection === "A";

    const finalTeamAUuid = playAsTeamA ? myTeamUuid : teamUuid;
    const finalTeamBUuid = playAsTeamA ? teamUuid : myTeamUuid;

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
      const result = await createGameMatch(
        data,
        turnstileToken
          ? { headers: { "CF-Turnstile-Response": turnstileToken } }
          : undefined,
      );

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
      {teamStore.teams[competitionSlug] && !teamStore.error && (
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (open) {
              setError(null);
              setTurnstileToken(null);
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
                <Label>Select Side</Label>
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
                <Label>Map</Label>
                <Select
                  value={selectedMap || ""}
                  onValueChange={setSelectedMap}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a map" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RANDOM">🎲 Random</SelectItem>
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
              <Label>Number of Scrimmages</Label>
              <Input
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

            <div className="flex flex-col gap-2">
              <TurnstileWidget
                action="scrimmage"
                className="min-h-[65px]"
                onVerify={(token) => {
                  setTurnstileToken(token);
                }}
                onExpire={() => {
                  setTurnstileToken(null);
                }}
                onError={() => {
                  setTurnstileToken(null);
                }}
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button variant={"outline"} onClick={handleCancel}>
                  Cancel
                </Button>
                <Button
                  disabled={isUploading || !turnstileToken}
                  onClick={handleSubmit}
                >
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
