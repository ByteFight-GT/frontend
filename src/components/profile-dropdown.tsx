import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from './ui/button'
import { User } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/utils/server';
import { signout } from '@/app/(auth-pages)/actions';
import { getPlayer } from '@/api/get';

interface Player {
  name: string,
  email: string,
  creationDateTime: string,
  badges: string[]
  hasTeam: boolean
}

export default async function ProfileDropdown() {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  let hasTeam = false;
  if (session) {
    const player: Player = await getPlayer(session.access_token);
    hasTeam = player.hasTeam;
    console.log(hasTeam);
  }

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
          <Link href="/login" >
            <DropdownMenuItem >Login</DropdownMenuItem>
          </Link>
          <Link href="/signup" >
            <DropdownMenuItem >Sign Up</DropdownMenuItem>
          </Link>
        </>
      ) : (
        <>
          <Link href="/profile">
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </Link>
          {hasTeam ? 
          <Link href="/team" >
            <DropdownMenuItem >Team</DropdownMenuItem>
          </Link>
          : 
          <Link href="/team-management" >
            <DropdownMenuItem >Find Team</DropdownMenuItem>
            </Link>
            }
          {/* <Link href="/settings" >
            <DropdownMenuItem >Settings</DropdownMenuItem>
          </Link> */}
          <DropdownMenuItem className="text-red-600">
            <form action={signout}>
              <button type="submit">
                Sign out
              </button>
            </form>
          </DropdownMenuItem>
        </>
      )}
        </DropdownMenuContent>
    </DropdownMenu>
  )
}