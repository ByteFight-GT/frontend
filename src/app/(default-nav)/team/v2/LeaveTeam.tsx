'use client'

import React from 'react'

import { Button } from "@/components/ui/button";

import { postLeaveTeam } from '@/api/post';
import { useRouter } from 'next/navigation';
import { useTeamStore } from '../teamStore';

interface LeaveTeamProps {
  jwt: string
}
export function LeaveTeam({ jwt }: LeaveTeamProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const clearTeam = useTeamStore(state => state.clearTeam);

  const onLeaveTeam = async () => {
    setIsLoading(true);
    try {
      await postLeaveTeam(jwt);

      // Update the team store before redirecting
      clearTeam();

      // Navigate programmatically
      router.push('/');
    } catch (error) {
      console.error("Error leaving team:", error);
      setIsLoading(false);
    }
  }

  return (
    <Button
      variant={"destructive"}
      onClick={onLeaveTeam}
      disabled={isLoading}
    >
      {isLoading ? 'Leaving...' : 'Leave Team'}
    </Button>
  )
}