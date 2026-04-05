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
        aria-label="View blue team"
        title="View blue team">
          <Button className='relative' variant="ghost" size="iconsm">
            <Image src="/blue_team_icon.svg" alt="Blue team" width={16} height={1} />
            <span className="sr-only">Blue Team</span>
          </Button>
        </Link>

        <Link
        href={teamBLink}
        target="_blank"
        aria-label="View green team"
        title="View green team">
          <Button className='relative' variant="ghost" size="iconsm">
            <Image src="/green_team_icon.svg" alt="Green team" width={16} height={16} />
            <span className="sr-only">Green Team</span>
          </Button>
        </Link>

      </div>

      <div className='w-full flex items-center justify-center gap-2'>
        <Image src="/logo.png" alt="ByteFight Logo" width={32} height={32} className='mr-2' />
        <h1>
          <span className='text-primary font-bold'>BYTEFIGHT 2026</span>
          <span className='text-muted-foreground'> | Viewing Match</span>
        </h1>      
      </div>
    </aside>
  );
};
