"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTeamStore } from '../team/teamStore';
import { toast } from 'sonner';
import { createTeam, joinTeam } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from '@/components/ui/label';

export function CreateTeamCard() {
  const [teamName, setTeamName] = useState('');
  const [showMembers, setShowMembers] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore(state => state.fetchTeam);

  const handleCreateTeam = async () => {
    setIsLoading(true);
    await toast.promise(async () => {
      await createTeam({
        name: teamName,
        displayMembers: showMembers
      });
      await fetchTeam();
      router.push('/');
    }, {
      loading: "Creating team...",
      success: "Team created!",
      error: (err) => {
        if (err instanceof ApiError) {
          return err.problem?.detail;
        }
        return "Network Error";
      }
    });
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <h2>Create Team</h2>
      </CardHeader>
      <CardContent className='mt-4'>

        <div>
          <p className='text-sm text-muted-foreground mb-1'>Team Name</p>
          <Input
          placeholder="Enter Team Name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          disabled={isLoading} />
        </div>

        <div className="flex items-center gap-2 mt-2">
          <Checkbox
            id="show-members"
            checked={showMembers}
            onCheckedChange={(checked) => setShowMembers(checked === true)}
          />
          <Label htmlFor="show-members" className="text-sm text-muted-foreground">
            Display team members publicly (you can always change this later)
          </Label>
        </div>

        <br />
        <Button onClick={handleCreateTeam} disabled={isLoading || !teamName.trim()}>
          {isLoading ? 'Creating...' : 'Create Team'}
        </Button>
      </CardContent>
    </Card>
  );
}

export function JoinTeamCard() {
  const [teamCode, setTeamCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore(state => state.fetchTeam);

  const handleJoinTeam = async () => {
    if (!teamCode.trim()) return;

    setIsLoading(true);
    await toast.promise(async () => {
      await joinTeam({ teamCode });
      await fetchTeam();
      router.push('/');
    }, {
      loading: "Joining team...",
      success: "Team joined successfully!",
      error: (err) => {
        if (err instanceof ApiError) {
          return err.problem?.detail;
        }

        return "Network Error";
      }
    });
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <h2>Join Team</h2>
      </CardHeader>
      <CardContent className='mt-4'>

        <div>
          <p className='text-sm text-muted-foreground mb-1'>Team Code</p>
          <Input
          placeholder="Enter Team Code"
          value={teamCode}
          onChange={(e) => setTeamCode(e.target.value)}
          disabled={isLoading} />
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          Ask a team member for the code found at the top of their team page.
        </p>

        <br />
        <Button onClick={handleJoinTeam} disabled={isLoading || teamCode.trim().length !== 8}>
          {isLoading ? 'Joining...' : 'Join Team'}
        </Button>
      </CardContent>
    </Card>
  );
}