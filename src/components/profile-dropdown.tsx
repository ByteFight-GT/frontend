"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from './ui/button'
import { User } from 'lucide-react'
import Link from 'next/link'
import { signout } from '@/app/(default-nav)/(auth-pages)/actions';
import { useState, useEffect } from 'react'
import { useTeamStore } from '@/app/(default-nav)/team/teamStore'
import { IconUserFilled } from "@tabler/icons-react";
import { toast } from 'sonner'
import { getCurrentUser } from '@/api/bytefight'

interface Player {
  name: string,
  email: string,
  creationDateTime: string,
  badges: string[]
  hasTeam: boolean
}

export default function ProfileDropdown({ session }: any) {
  const { hasTeam } = useTeamStore();
  const fetchTeam = useTeamStore((state) => state.fetchTeam);

  useEffect(() => {
    if (session.isAuthenticated) {
      fetchTeam();
    }
  }, [fetchTeam]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="text-foreground cursor-pointer bg-zinc-800 hover:bg-zinc-700 transition rounded-md w-10 h-10 p-2 flex items-center justify-center">
          <IconUserFilled className="w-5 h-5" />
          <span className="sr-only">User menu</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {!session.isAuthenticated ? (
          <>
            <Link href="/login">
              <DropdownMenuItem>Login</DropdownMenuItem>
            </Link>
            <Link href="/signup">
              <DropdownMenuItem>Sign Up</DropdownMenuItem>
            </Link>
          </>
        ) : (
          <>
            <Link href="/profile">
              <DropdownMenuItem>Profile</DropdownMenuItem>
            </Link>
            {hasTeam ? (
              <Link href="/team">
                <DropdownMenuItem>Team</DropdownMenuItem>
              </Link>
            ) : (
              <Link href="/team-management">
                <DropdownMenuItem>Find Team</DropdownMenuItem>
              </Link>
            )}
            {
              session.user.admin && <Link href="/admin">
                <DropdownMenuItem>Admin</DropdownMenuItem>
              </Link>
            }
            <DropdownMenuItem onClick={async () => {
              toast.info("Signed out");
              await signout();
            }} className="cursor-pointer text-red-600">
              Sign out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}