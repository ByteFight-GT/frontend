"use client"

import Link from 'next/link'
import { IconUserFilled } from "@tabler/icons-react";
import { toast } from 'sonner'
import { SessionInfo } from '@/api/get';
import { signout } from '@/app/(default-nav)/(auth-pages)/actions';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './DropdownMenu';
import { Button } from './Button/Button';
import { cn } from '@/utils/shadcn';


const DEFAULT_CLASSES = "rounded-md h-10 w-10";

type ProfileDropdownProps = {
  session: SessionInfo;
} & React.ComponentPropsWithoutRef<"button">;
export function ProfileDropdown({
  session,
  className,
  ...props
}: ProfileDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
        aria-label="User menu"
        variant="secondary"
        size="icon"
        className={cn(DEFAULT_CLASSES, className)}
        {...props}>
          <IconUserFilled />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className='w-fit'>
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
            {/*<Link href="/find-team">
              <DropdownMenuItem>Find Team</DropdownMenuItem>
            </Link>*/}
            {
              session.user?.admin && <Link href="/admin">
                <DropdownMenuItem>Admin</DropdownMenuItem>
              </Link>
            }
            <DropdownMenuItem onClick={async () => {
              toast.info("Logged out");
              await signout();
            }} className="cursor-pointer text-destructive-foreground">
              Log out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}