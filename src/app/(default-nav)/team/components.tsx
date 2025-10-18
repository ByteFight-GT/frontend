'use client'

import React from 'react'

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useState } from 'react';
import { getTeam } from '@/api/get';

import useSWR from 'swr';
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Dialog,
  DialogTrigger
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { postLeaveTeam, postScrimmage } from '@/api/post';
import { useRouter } from 'next/navigation';
import { useTeamStore } from './teamStore';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from 'sonner';
import { SwordsIcon  } from 'lucide-react';
import { Session } from '@supabase/supabase-js';

export function ViewSubmission() {
  const competition = 'Snake'
  return (
    <Button asChild variant="outline">
      <Link href={`competitions/${competition}`}>
        View Submission
      </Link>
  </Button>
  )
}

interface LeaveTeamProps {
  jwt: string
}
export function LeaveTeam({jwt}: LeaveTeamProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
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

interface ScrimmageButtonProps {
  session: Session;
  teamId: string | null;
}
export function ScrimmageButton({ session, teamId }: ScrimmageButtonProps) {
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedMap, setSelectedMap] = useState<string | null>(null);
  const [numScrimmages, setNumScrimmages] = useState<number>(1)
  
  const maps = ["pillars", "great_divide", "cage", "empty", "empty_large", "ssspline", "combustible_lemons", "arena", "ladder", "compasss", "recurve", "ssspiral", "diamonds", "attrition"];

  const { data: myTeam, error: myTeamError } = useSWR(
    session?.access_token ? '/api/v1/team/my-team' : null,
    () => getTeam(session.access_token)
  );
  const isSelf = !teamId;
  if (!teamId) {
    teamId = myTeam?.id;
  }

  const handleCancel = () => {
    setError(null);
    setIsDialogOpen(false);
    setSelectedMap(null);
  };

  const handleSubmit = async () => {
    if (!selectedMap || !myTeam) {
      setError("Please select a map and ensure you have a team.");
      return;
    }


    setIsUploading(true);
    setError(null);

    const result = await postScrimmage(session.access_token, Number(teamId), numScrimmages, selectedMap);
    console.log(result)

    if (!result.title) {
      setIsDialogOpen(false);
      toast.success("Successfully submitted scrimmages");
    } else {
      setIsDialogOpen(false);
      toast.error("Submissions failed: " + result.detail);
    }

    setIsUploading(false);
  };

  return (
    <>
      {myTeam && !myTeam.error &&
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setError(null);
              setIsDialogOpen(true);
            }}>
              <SwordsIcon/>
              {isSelf? "Self Scrimmage": "Scrimmage"}
            </Button>
          </DialogTrigger>   
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Scrimmage</DialogTitle>
              <DialogDescription>Submit a scrimmage against {isSelf? "yourself": "an opponent"}</DialogDescription>
            </DialogHeader>
            <Label>
              Map
            </Label>
            <Select onValueChange={setSelectedMap}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a map" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {maps.map((mapName) => (
                    <SelectItem key={mapName} value={mapName}>
                      {mapName.replace("_", " ")}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Label>
              Number of Scrimmages
            </Label>
            <Input
              type="number"
              value={numScrimmages}
              onChange={(e) => setNumScrimmages(Math.max(1, Number(e.target.value) || 1))}
              min={1}
              max={10}
              className="w-[180px]"
            />
            {error && <p className="text-red-500">{error}</p>}
            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button variant={"outline"} onClick={handleCancel}>
                  Cancel
                </Button>
                <Button disabled={isUploading} onClick={handleSubmit}>
                  {isUploading ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    </>
  );
}