"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { postCreateTeam, postJoinTeam } from '@/api/post';
import { useTeamStore } from '../team/teamStore';
import { toast } from 'sonner';

interface SessionProps {
  jwt: string;
}

export function CreateTeamCard({ jwt }: SessionProps) {
  const [teamName, setTeamName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore(state => state.fetchTeam);
  
  const handleCreateTeam = async () => {
    setIsLoading(true);
    const response = await postCreateTeam(jwt, teamName);
    console.log("RESPONSE ", response);                  
    const data = response instanceof Response ? await response.json() : response;            
    if (data.error || data.detail) {
      toast.error(data.detail || data.error || 'Failed to create team');
      setIsLoading(false);
      return { success: false };
    }
    
    // Success - valid team object returned
    await fetchTeam(jwt);
    toast.success('Team created successfully');
    setIsLoading(false);
    router.push('/');
    return { success: true, data };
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

export function StatsCard({ jwt }: SessionProps) {
  const [teamCode, setTeamCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchTeam = useTeamStore(state => state.fetchTeam);
  
  const handleJoinTeam = async () => {
    if (!teamCode.trim()) return;
    
    setIsLoading(true);
    const data = await postJoinTeam(jwt, teamCode);
                      
    if (data.error || data.detail) {
      toast.error(data.detail || data.error || 'Failed to create team');
      setIsLoading(false);
      return { success: false };
    }
    await fetchTeam(jwt);
    toast.success('Team joined successfully');
    router.push('/');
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