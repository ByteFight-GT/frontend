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
import { signout } from '@/app/(auth-pages)/actions';
import { useState, useEffect } from 'react'
import { useTeamStore } from '@/app/team/teamStore'
import { toast } from 'sonner'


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

    console.log(hasTeam)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
          <span className="sr-only">User menu</span>
        </Button>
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
            <DropdownMenuItem className="text-red-600">
              <form action={signout}>
                <button type="submit">Sign out</button>
              </form>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}