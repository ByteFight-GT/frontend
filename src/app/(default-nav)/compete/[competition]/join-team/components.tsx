"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { toast } from "sonner";
import { createCompetitionTeam, joinCompetitionTeam } from "@/api/bytefight";
import { TeamSettingsDto, JoinTeamDto } from "@/api/model";
import { ApiError } from "@/app/types/api-error";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useCompetition } from "../components/CompetitionProvider";

export function CreateTeamCard() {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const [teamName, setTeamName] = useState("");
  const [showMembers, setShowMembers] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore((state) => state.fetchTeam);


  useEffect(() => {
      const spritesheet = new Image();
      const boardImage = new Image();
  
    
    }, []);

  const handleCreateTeam = async () => {
    setIsLoading(true);

    const dto: TeamSettingsDto = {
      name: teamName,
      displayMembers: showMembers,
    };

    await toast.promise(
      async () => {
        await createCompetitionTeam(competitionSlug, dto);
        await fetchTeam(competitionSlug);
        router.push(`/compete/${competitionSlug}/team`);
      },
      {
        loading: "Creating team...",
        success: "Team created!",
        error: (err) => {
          if (err instanceof ApiError) {
            return err.problem?.detail;
          }
          return "Network Error";
        },
      },
    );
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <h2>Create Team</h2>
      </CardHeader>
      <CardContent className="mt-4">
        <Input
          label="Team Name"
          placeholder="Enter Team Name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          disabled={isLoading}
        />

        <div className="flex items-center gap-2 mt-2">
          <Checkbox
            id="show-members"
            checked={showMembers}
            onCheckedChange={(checked) => setShowMembers(checked === true)}
          />
          <Label
            htmlFor="show-members"
            className="text-sm text-muted-foreground"
          >
            Display team members publicly (you can always change this later)
          </Label>
        </div>

        <br />
        <Button
          onClick={handleCreateTeam}
          disabled={isLoading || !teamName.trim()}
        >
          {isLoading ? "Creating..." : "Create Team"}
        </Button>
      </CardContent>
    </Card>
  );
}

export function JoinTeamCard() {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const [teamCode, setTeamCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore((state) => state.fetchTeam);

  const handleJoinTeam = async () => {
    if (!teamCode.trim()) return;

    const dto: JoinTeamDto = { joinCode: teamCode };
    setIsLoading(true);
    await toast.promise(
      async () => {
        await joinCompetitionTeam(competitionSlug, dto);
        await fetchTeam(competitionSlug);
        router.push(`/compete/${competitionSlug}/team`);
      },
      {
        loading: "Joining team...",
        success: "Team joined successfully!",
        error: (err) => {
          if (err instanceof ApiError) {
            return err.problem?.detail;
          }

          return "Network Error";
        },
      },
    );
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <h2>Join Team</h2>
      </CardHeader>
      <CardContent className="mt-4">
        <Input
          label="Team Code"
          placeholder="Enter Team Code"
          value={teamCode}
          onChange={(e) => setTeamCode(e.target.value)}
          disabled={isLoading}
        />

        <p className="mt-2 text-sm text-muted-foreground">
          Ask a team member for the code found at the top of their team page.
        </p>

        <br />
        <Button
          onClick={handleJoinTeam}
          disabled={isLoading || teamCode.trim().length !== 8}
        >
          {isLoading ? "Joining..." : "Join Team"}
        </Button>
      </CardContent>
    </Card>
  );
}
