"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { postCreateTeam, postJoinTeam } from '@/api/post';
import { redirect } from 'next/navigation';

interface SessionProps {
  jwt: string;
}

export function CreateTeamCard({ jwt }: SessionProps) {
  const [teamName, setTeamName] = useState('');

  const handleCreateTeam = async () => {
    await postCreateTeam(jwt, teamName);
    redirect('/team');
  };

  return (
    <Card className='md:w-1/2 '>
      <CardHeader>
        <CardTitle>Create Team <span className="text-red"></span></CardTitle>
      </CardHeader>
      <CardContent>
        <p>Team Name<span className="text-red-400">*</span></p>
        <Input 
          placeholder="Enter Team Name" 
          value={teamName} 
          onChange={(e) => setTeamName(e.target.value)} 
        />
        <Button onClick={handleCreateTeam} className="mt-5">Create Team</Button>
      </CardContent>
    </Card>
  );
}

export function StatsCard({ jwt }: SessionProps) {
  const [teamCode, setTeamCode] = useState('');

  const handleJoinTeam = async () => {
    console.log(teamCode);
    await postJoinTeam(jwt, teamCode);
    redirect('/team');
  };

  return (
    <Card className='md:w-1/2 md:ml-4 md:mt-0 mt-4'>
      <CardHeader>
        <CardTitle>Join Team</CardTitle>
      </CardHeader>
      <CardContent>
        <p >Team Code<span className="text-red-400">*</span></p>
        <Input placeholder="Enter Team Code" 
        value={teamCode}
        onChange={(e) => setTeamCode(e.target.value)}/>
        <Button onClick={handleJoinTeam} className="mt-5">Join Team</Button>
      </CardContent>
    </Card>
  );
}
