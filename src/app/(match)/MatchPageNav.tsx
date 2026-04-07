"use client";

import React from 'react';
import Link from 'next/link';
import {
  ChartNoAxesCombinedIcon,
  HomeIcon,
  TrophyIcon,
  FileIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { DEFAULT_COMPETITION_SLUG } from '@/utils/competition';

type MatchPageNavLink = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

type MatchPageNavProps = {
  competitionSlug: string;
  teamAUuid: string;
  teamBUuid: string;
};

export const MatchPageNav = ({ competitionSlug, teamAUuid, teamBUuid }: MatchPageNavProps) => {
  const resolvedCompetitionSlug = competitionSlug || DEFAULT_COMPETITION_SLUG;
  const teamALink = `/compete/${resolvedCompetitionSlug}/team/${teamAUuid}`;
  const teamBLink = `/compete/${resolvedCompetitionSlug}/team/${teamBUuid}`;

  const MATCH_SIDE_NAV_LINKS: MatchPageNavLink[] = [
    { href: '/', label: 'Home', icon: <HomeIcon /> },
    { href: `/compete/${resolvedCompetitionSlug}`, label: 'Compete', icon: <TrophyIcon /> },
    { href: `/compete/${resolvedCompetitionSlug}/leaderboard`, label: 'Leaderboard', icon: <ChartNoAxesCombinedIcon /> },
    { href: `/compete/${resolvedCompetitionSlug}/resources`, label: 'Competition Resources', icon: <FileIcon /> },
  ];

  return (
    <aside className="MatchPageNav-container">

      <div className='flex items-center'>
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

        <Link
        href={teamALink}
        target="_blank"
        aria-label="View team A"
        title="View team A">
          <Button className='relative' variant="ghost" size="iconsm">
            <Image src="/3600/team_a_icon.svg" alt="Team A" width={16} height={16} />
            <span className="sr-only">Team A</span>
          </Button>
        </Link>

        <Link
        href={teamBLink}
        target="_blank"
        aria-label="View team B"
        title="View team B">
          <Button className='relative' variant="ghost" size="iconsm">
            <Image src="/3600/team_b_icon.svg" alt="Team B" width={16} height={16} />
            <span className="sr-only">Team B</span>
          </Button>
        </Link>

      </div>

      <div className='w-full flex items-center justify-center gap-2'>
        <Image src="/logo.png" alt="ByteFight Logo" width={32} height={32} className='mr-2' />
        <h1>
          <span className='text-primary font-bold'>BYTEFIGHT</span>
          <span className='text-muted-foreground'> | Viewing Match</span>
        </h1>      
      </div>
    </aside>
  );
};
