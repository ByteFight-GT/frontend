"use client";

import React from "react";
import { PencilIcon } from "lucide-react";
import { toast } from "sonner";
import useSWR, { mutate } from "swr";

import { editTeam, getMyCompetitionTeam } from "@/api/bytefight";
import {
  Button, Input, InputLabel, Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components";
import { ApiError } from "@/app/types/api-error";
import { TeamSettingsDto } from "@/api/model";
import { useCompetition } from "../../components/CompetitionProvider";

const QUOTE_MAX_LENGTH = 100;

type RecruitingTeamSettingsDto = TeamSettingsDto & {
  lookingForPlayers?: boolean;
};

type RecruitingSelfTeam = NonNullable<
  Awaited<ReturnType<typeof getMyCompetitionTeam>>
> & {
  lookingForPlayers?: boolean | null;
};

interface EditTeamProps {
  onNameUpdate?: (name: string) => void;
  onQuoteUpdate?: (quote: string) => void;
}

export function EditTeam({ onNameUpdate, onQuoteUpdate }: EditTeamProps) {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const {
    data: team,
    error: teamError,
    isLoading,
  } = useSWR(`/api/v1/competition/${competitionSlug}/teams/my-team`, () => {
    return getMyCompetitionTeam(competitionSlug);
  });

  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [name, setName] = React.useState("");
  const [quote, setQuote] = React.useState("");
  const [lookingForPlayers, setLookingForPlayers] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    const recruitingTeam = team as RecruitingSelfTeam | undefined;
    if (recruitingTeam) {
      setName(recruitingTeam.name ?? "");
      setQuote(recruitingTeam.quote ?? "");
      setLookingForPlayers(recruitingTeam.lookingForPlayers === true);
    }
  }, [team]);

  const handleCancel = () => {
    const recruitingTeam = team as RecruitingSelfTeam | undefined;
    if (recruitingTeam) {
      setName(recruitingTeam.name ?? "");
      setQuote(recruitingTeam.quote ?? "");
      setLookingForPlayers(recruitingTeam.lookingForPlayers === true);
    }
    setError(null);
    setIsDialogOpen(false);
  };

  const handleSave = async () => {
    if (!name.trim() || !quote.trim()) return;
    setIsSaving(true);
    setError(null);

    try {
      if (!team?.uuid) {
        throw new Error("Team UUID is not defined");
      }

      const dto: RecruitingTeamSettingsDto = {
        name,
        quote,
        displayMembers: team.displayMembers,
        lookingForPlayers,
      };

      await editTeam(team.uuid, dto);
      toast.success("Team updated successfully");
      setIsDialogOpen(false);

      onNameUpdate?.(name);
      onQuoteUpdate?.(quote);

      mutate(`/api/v1/competition/${competitionSlug}/teams/my-team`);
    } catch (e) {
      if (e instanceof ApiError) {
        toast.error(e.problem?.detail || e.message);
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return null;
  if (teamError) return <div>Failed to load team.</div>;
  if (!team) return <div>No team found.</div>;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          onClick={() => {
            setError(null);
            setName(team.name ?? "");
            setQuote(team.quote ?? "");
            setLookingForPlayers(
              (team as RecruitingSelfTeam).lookingForPlayers === true,
            );
            setIsDialogOpen(true);
          }}
        >
          <PencilIcon size="1em" />
          Edit Team
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Team</DialogTitle>
          <DialogDescription>
            Make changes to fields. Click save when done.
          </DialogDescription>
        </DialogHeader>

        <div className="grid w-full items-center gap-1.5">
          <InputLabel htmlFor="name">Name</InputLabel>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your team name"
          />

          <InputLabel htmlFor="quote">Quote</InputLabel>
          <Input
            id="quote"
            value={quote}
            onChange={(e) =>
              setQuote(e.target.value.slice(0, QUOTE_MAX_LENGTH))
            }
            placeholder="Enter your team quote"
          />
          <div className="flex justify-end text-sm text-muted-foreground">
            {quote.length}/{QUOTE_MAX_LENGTH} characters
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Checkbox
              id="looking-for-players"
              checked={lookingForPlayers}
              onCheckedChange={(checked) =>
                setLookingForPlayers(checked === true)
              }
              disabled={isSaving}
            />
            <InputLabel
              htmlFor="looking-for-players"
              className="text-sm text-muted-foreground cursor-pointer select-none"
            >
              Looking for players
            </InputLabel>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <DialogFooter>
          <div className="flex flex-row gap-4 justify-end">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving || !quote.trim() || !name.trim()}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
