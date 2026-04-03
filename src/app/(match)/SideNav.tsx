"use client";

import React from 'react';
import Link from 'next/link';
import {
  CircleHelpIcon,
  Code2Icon,
  HomeIcon,
  TrophyIcon,
  UsersRoundIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

type SideNavLink = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

const MATCH_SIDE_NAV_LINKS: SideNavLink[] = [
  { href: '/home', label: 'Home', icon: <HomeIcon /> },
  { href: '/compete/bf2026', label: 'Compete', icon: <TrophyIcon /> },
  { href: '/devs', label: 'Devs', icon: <Code2Icon /> },
  { href: '/past_years', label: 'Past Years', icon: <UsersRoundIcon /> },
  { href: '/faq', label: 'FAQ', icon: <CircleHelpIcon /> },
];

export const SideNav = () => {
  return (
    <aside className="sidenav-container">
      {MATCH_SIDE_NAV_LINKS.map(({ href, label, icon }) => 
        <Link
        key={href}
        href={href}
        aria-label={label}
        title={label}>
          <Button className='relative' variant="ghost" size="iconsm">
            {icon}
            <span className="sr-only">{label}</span>
          </Button>
        </Link>
      )}

      <Link href="/" className='mt-auto'>
        <div className='sidenav-container-vertical-nameplate'>
          BYTEFIGHT
        </div>
      </Link>

      <Image src="/logo.png" alt="ByteFight Logo" width={32} height={32} className='mt-2' />
    </aside>
  );
};
