"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Button, 
  Checkbox, 
  Input, 
  InputLabel, 
  Card, 
  CardContent, 
  CardHeader
} from "@/components";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { toast } from "sonner";
import { createCompetitionTeam, joinCompetitionTeam } from "@/api/bytefight";
import { TeamSettingsDto, JoinTeamDto } from "@/api/model";
import { ApiError } from "@/app/types/api-error";
import { useCompetition } from "../components/CompetitionProvider";

type RecruitingTeamSettingsDto = TeamSettingsDto & {
  lookingForPlayers?: boolean;
};

export function CreateTeamCard() {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const [teamName, setTeamName] = useState("");
  const [lookingForPlayers, setLookingForPlayers] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore((state) => state.fetchTeam);
  const handleCreateTeam = async () => {
    setIsLoading(true);

    const dto: RecruitingTeamSettingsDto = {
      name: teamName,
      displayMembers: true,
      lookingForPlayers,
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
            id="looking-for-players"
            checked={lookingForPlayers}
            onCheckedChange={(checked) => setLookingForPlayers(checked === true)}
            disabled={isLoading}
          />
          <InputLabel
            htmlFor="looking-for-players"
            className="text-sm text-muted-foreground"
          >
            Looking for players
          </InputLabel>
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
