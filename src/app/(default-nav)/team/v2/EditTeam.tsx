"use client";

import React from "react";
import { PencilIcon } from "lucide-react";
import { toast } from "sonner";
import useSWR, { mutate } from "swr";

import { editTeam, getCurrentTeam } from "@/api/bytefight";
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
import { ApiError } from "@/app/types/api-error";

const QUOTE_MAX_LENGTH = 100;

interface EditTeamProps {
  onNameUpdate?: (name: string) => void;
  onQuoteUpdate?: (quote: string) => void;
}

export function EditTeam({ onNameUpdate, onQuoteUpdate }: EditTeamProps) {
  const {
    data: team,
    error: teamError,
    isLoading,
  } = useSWR("/api/v1/team/my-team", getCurrentTeam);

  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [name, setName] = React.useState("");
  const [quote, setQuote] = React.useState("");
  const [isSaving, setIsSaving] = React.useState(false);

  // when team data loads, sync form fields
  React.useEffect(() => {
    if (team) {
      setName(team.name ?? "");
      setQuote(team.quote ?? "");
    }
  }, [team]);

  const handleCancel = () => {
    if (team) {
      setName(team.name ?? "");
      setQuote(team.quote ?? "");
    }
    setError(null);
    setIsDialogOpen(false);
  };

  const handleSave = async () => {
    if (!name.trim() || !quote.trim()) return;
    setIsSaving(true);
    setError(null);

    try {
      await editTeam({ name, quote });
      toast.success("Team updated successfully");
      setIsDialogOpen(false);

      // Update parent components immediately
      if (onNameUpdate) {
        onNameUpdate(name);
      }
      if (onQuoteUpdate) {
        onQuoteUpdate(quote);
      }

      // Trigger SWR mutation to refresh cache
      mutate("/api/v1/team/my-team");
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
            placeholder="Enter your name"
          />

          <Label htmlFor="quote">Quote</Label>
          <Input
            id="quote"
            value={quote}
            onChange={(e) =>
              setQuote(e.target.value.slice(0, QUOTE_MAX_LENGTH))
            }
            placeholder="Enter your quote"
          />

          <div className="flex justify-end text-sm text-gray-500">
            {quote.length}/{QUOTE_MAX_LENGTH} characters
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
