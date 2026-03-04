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
import { createGameMatch} from "@/api/bytefight";
import { CreateMatchDto } from "@/api/model";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { MAPS } from "../types";
import { ApiError } from "@/app/types/api-error";
import { useCompetition } from "../../components/CompetitionProvider";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ScrimmageButtonProps {
  teamUuid?: string;
  noButtonText?: boolean;
  variant?: ButtonProps["variant"];
  isSelf: boolean;
  className?: string;
}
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
  const [selectedMap, setSelectedMap] = React.useState<string | null>(null);
  const [numScrimmages, setNumScrimmages] = React.useState<number>(1);

  const teamStore = useTeamStore();

  if (!teamUuid) {
    teamUuid = teamStore.teams[competitionSlug].uuid?.toString();
  }

  const handleCancel = () => {
    setError(null);
    setIsDialogOpen(false);
    setSelectedMap(null);
  };

  const handleSubmit = async () => {
    if (!teamStore.teams) {
      setError("Please select a map and ensure you have a team.");
      return;
    }

    setIsUploading(true);
    setError(null);

    const data : CreateMatchDto = {
      competitionSlug: competition.slug,
      ladder: "scrimmage",
      teamAUuid: teamStore.teams[competitionSlug].uuid?.toString(),
      teamBUuid: teamUuid,
      matchSettings: {
        map: selectedMap
      }

    }
    

    

    await toast.promise(
      createGameMatch(data),
      {
        success: () => {
          setIsDialogOpen(false);
          return "Successfully submitted scrimmages";
        },
        error: (e) =>
          e instanceof ApiError ? e.problem?.detail : "Submissions failed",
      },
    );

    setIsUploading(false);
  };

  return (
    <>
      {teamStore.teams[competitionSlug] && !teamStore.error && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant={variant}
              size={noButtonText ? "icon" : "default"}
              className={className}
              onClick={() => {
                setError(null);
                setIsDialogOpen(true);
              }}
            >
              <SwordsIcon />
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
            <Label>
              Map
            </Label>
            <Select onValueChange={setSelectedMap}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a map" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {MAPS.map((mapName) => (
                    <SelectItem key={mapName} value={mapName}>
                      {mapName.replaceAll("_", " ")}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Label>Number of Scrimmages</Label>
            <Input
              type="number"
              value={numScrimmages}
              onChange={(e) =>
                setNumScrimmages(Math.max(1, Number(e.target.value) || 1))
              }
              min={1}
              max={10}
              className="w-[180px]"
            />
            {error && <p className="text-red-500">{error}</p>}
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
