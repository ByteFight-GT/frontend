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

interface Player {
  name: string,
  email: string,
  creationDateTime: string,
  badges: string[]
  hasTeam: boolean
}

interface SessionProps {
  session: any
}

export default function ProfileDropdown({ session }: SessionProps) {

  const { hasTeam } = useTeamStore();
  const jwt = session?.access_token;
  const fetchTeam = useTeamStore((state) => state.fetchTeam);

  useEffect(() => {
    if (jwt) {
      fetchTeam(jwt);
    }
  }, [jwt, fetchTeam]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="text-zinc-50 cursor-pointer bg-zinc-800 hover:bg-zinc-700 transition rounded-md w-10 h-10 p-2 flex items-center justify-center">
          <IconUserFilled className="w-5 h-5"/>
          <span className="sr-only">User menu</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {!session ? (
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
            <DropdownMenuItem onClick={async () => await signout()} className="cursor-pointer text-red-600">
              Sign out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}