"use client";

import React from "react";
import { PencilIcon } from "lucide-react";
import { toast } from "sonner";
import useSWR, { mutate } from "swr";

import { editTeam, getMyCompetitionTeam } from "@/api/bytefight";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox"; // ✅ import checkbox
import { ApiError } from "@/app/types/api-error";
import { TeamSettingsDto } from "@/api/model";
import { useCompetition } from "../../components/CompetitionProvider";

const QUOTE_MAX_LENGTH = 100;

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
  const [displayMembers, setDisplayMembers] = React.useState(true);
  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    if (team) {
      setName(team.name ?? "");
      setQuote(team.quote ?? "");
      setDisplayMembers(team.displayMembers ?? true);
    }
  }, [team]);

  const handleCancel = () => {
    if (team) {
      setName(team.name ?? "");
      setQuote(team.quote ?? "");
      setDisplayMembers(team.displayMembers ?? true);
    }
    setError(null);
    setIsDialogOpen(false);
  };

  const handleSave = async () => {
    if (!name.trim() || !quote.trim()) return;
    setIsSaving(true);
    setError(null);

    try {
      const dto: TeamSettingsDto = { name, quote, displayMembers };
      if (!team?.uuid) {
        throw new Error("Team UUID is not defined");
      }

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
            setDisplayMembers(team.displayMembers ?? true);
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
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your team name"
          />

          <Label htmlFor="quote">Quote</Label>
          <Input
            id="quote"
            value={quote}
            onChange={(e) =>
              setQuote(e.target.value.slice(0, QUOTE_MAX_LENGTH))
            }
            placeholder="Enter your team quote"
          />
          <div className="flex justify-end text-sm text-gray-500">
            {quote.length}/{QUOTE_MAX_LENGTH} characters
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Checkbox
              id="display-members"
              checked={displayMembers}
              onCheckedChange={(checked) => setDisplayMembers(checked === true)}
              disabled={isSaving}
            />
            <Label
              htmlFor="display-members"
              className="text-sm text-muted-foreground cursor-pointer select-none"
            >
              Display team members publicly
            </Label>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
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
