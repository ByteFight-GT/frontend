"use server";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components';
import {
  ChartNoAxesCombinedIcon,
  HomeIcon,
  TrophyIcon,
  FileIcon,
} from 'lucide-react';
import Image from 'next/image';

import { DEFAULT_COMPETITION_SLUG } from '@/utils/competition';

import styles from './MatchPageNav.module.css';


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

export default async function MatchPageNav({ competitionSlug, teamAUuid, teamBUuid }: MatchPageNavProps) {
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
    <nav className={styles.container}>

      <div className='w-full flex items-center gap-2'>
        <Image src="/logo.png" alt="ByteFight Logo" width={32} height={32} className='mr-2' />
        <h1>
          <span className='text-primary font-bold'>BYTEFIGHT</span>
          <span className='text-muted-foreground'> &gt; Viewing Match</span>
        </h1>      
      </div>

      <div className='flex items-center'>
        {MATCH_SIDE_NAV_LINKS.map(({ href, label, icon }) => 
          <Button key={href} asChild className='relative' variant="ghost" size="icon">
            <Link href={href} aria-label={label} title={label}>
              {icon}
              <span className="sr-only">{label}</span>
            </Link>
          </Button>
        )}

        <Button asChild className='relative' variant="ghost" size="icon">
          <Link href={teamALink} target="_blank" aria-label="View team A" title="View team A">
            <Image src="/comps/cs3600_sp2026/team_icons/a.svg" alt="Team A" width={16} height={16} />
            <span className="sr-only">Team A</span>
          </Link>
        </Button>

        <Button asChild className='relative' variant="ghost" size="icon">
          <Link href={teamBLink} target="_blank" aria-label="View team B" title="View team B">
            <Image src="/comps/cs3600_sp2026/team_icons/b.svg" alt="Team B" width={16} height={16} />
            <span className="sr-only">Team B</span>
          </Link>
        </Button>

      </div>
    </nav>
  );
};
