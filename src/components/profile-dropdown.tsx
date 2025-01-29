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

export default async function ProfileDropdown() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">User menu</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
        {!user ? (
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
          <Link href="/team" >
            <DropdownMenuItem >Team</DropdownMenuItem>
          </Link>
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