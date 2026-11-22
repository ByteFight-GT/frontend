"use server";

import React from 'react';
import Link from 'next/link';
import { Badge, Button, ProfileDropdown } from '@/components';
import { getCompetitionBySlug } from '@/api/bytefight';
import {
  ChartNoAxesCombinedIcon,
  HomeIcon,
  TrophyIcon,
  FileIcon,
} from 'lucide-react';
import Image from 'next/image';

import { DEFAULT_COMPETITION_SLUG } from '@/utils/competition';

import styles from './MatchPageNav.module.css';
import { IconBrandDiscordFilled, IconBrandInstagram } from '@tabler/icons-react';
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from '@/constants';
import { getSession } from '@/api/get';


type MatchPageNavProps = {
  competitionSlug: string;
  teamAUuid: string;
  teamBUuid: string;
};

export default async function MatchPageNav({ competitionSlug, teamAUuid, teamBUuid }: MatchPageNavProps) {
  const resolvedCompetitionSlug = competitionSlug || DEFAULT_COMPETITION_SLUG;
  const competition = await getCompetitionBySlug(resolvedCompetitionSlug);
  const teamALink = `/compete/${resolvedCompetitionSlug}/team/${teamAUuid}`;
  const teamBLink = `/compete/${resolvedCompetitionSlug}/team/${teamBUuid}`;

  const userSession = await getSession();

  return (
    <nav className={`${styles.container} gap-4`}>
      <Link
        className="flex items-center gap-x-2 font-bold text-primary transition duration-100 hover:brightness-200"
        href="/home"
      >
        <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
        ByteFight
      </Link>

      <span className="max-w-full truncate text-sm font-medium">
        {competition.name}
      </span>


      {!competition.active && (
        <Badge variant="secondary">
          Inactive
        </Badge>
      )}
      {!competition.allowNewSubmission && (
        <Badge variant="secondary">
          Submissions Closed
        </Badge>
      )}
      {competition.internal && (
        <Badge variant="complementary">
          Internal Only
        </Badge>
      )}

      <div className="hidden items-center gap-4 text-muted-foreground lg:flex ml-auto">
        <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-primary transition" />
        </Link>

        <Link href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
          <IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-primary transition" />
        </Link>
        <ProfileDropdown session={userSession} className="rounded-none" />
      </div>
    </nav>
  );
};
