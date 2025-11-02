"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTeamStore } from '../team/teamStore';
import { toast } from 'sonner';
import { createTeam, joinTeam } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';

export function CreateTeamCard() {
  const [teamName, setTeamName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore(state => state.fetchTeam);

  const handleCreateTeam = async () => {
    setIsLoading(true);
    await toast.promise(async () => {
      await createTeam({
        name: teamName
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
    <Card className='md:w-1/2'>
      <CardHeader>
        <CardTitle>Create Team <span className="text-red"></span></CardTitle>
      </CardHeader>
      <CardContent>
        <p>Team Name<span className="text-red-400">*</span></p>
        <Input
          placeholder="Enter Team Name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          disabled={isLoading}
        />
        <Button
          onClick={handleCreateTeam}
          className="mt-5"
          disabled={isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Team'}
        </Button>
      </CardContent>
    </Card>
  );
}

export function StatsCard() {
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
    <Card className='md:w-1/2 md:ml-4 md:mt-0 mt-4'>
      <CardHeader>
        <CardTitle>Join Team</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Team Code<span className="text-red-400">*</span></p>
        <Input
          placeholder="Enter Team Code"
          value={teamCode}
          onChange={(e) => setTeamCode(e.target.value)}
          disabled={isLoading}
        />
        <Button
          onClick={handleJoinTeam}
          className="mt-5"
          disabled={isLoading}
        >
          {isLoading ? 'Joining...' : 'Join Team'}
        </Button>
      </CardContent>
    </Card>
  );
}