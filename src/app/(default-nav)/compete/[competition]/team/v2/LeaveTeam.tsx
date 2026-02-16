"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useRouter } from "next/navigation";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { leaveCompetitionTeam } from "@/api/bytefight";
import { SelfTeamDto } from "@/api/model";
import { toast } from "sonner";
import { ApiError } from "@/app/types/api-error";




export function LeaveTeam({ team }: { team: SelfTeamDto }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const clearTeam = useTeamStore((state) => state.clearTeam);

  const onLeaveTeam = async () => {
    const slug: string = team.competition.slug;
    setIsLoading(true);
    try {
      await leaveCompetitionTeam(slug);
      clearTeam(slug);
      toast.info("Left team.");
      console.log(slug);
      router.push(`/compete/${slug}/join-team`);
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error("Failed to leave team", { description: error.problem?.detail });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={isLoading}>
          {isLoading ? "Leaving..." : "Leave Team"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Leave your team?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to leave your team <i>{team.name}</i>?

            {team.members.length <= 1 &&
              <span className="font-bold text-2xl mt-3"><br />You are the last player on this team. Once you leave, this team will be <span className="underline">PERMANENTLY DELETED</span>.</span>
            }
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onLeaveTeam}
            disabled={isLoading}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {isLoading ? "Leaving..." : "Yes, Leave Team"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
