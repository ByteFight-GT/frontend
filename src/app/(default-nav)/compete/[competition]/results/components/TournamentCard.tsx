"use client";

import React from 'react';
import "./TournamentCard.css";
import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

type TournamentCardProps = {
  name: string;
  date: string;
  prizes: string;
  filename: string;
}

export const TournamentCard = (props: TournamentCardProps) => {
  const formattedDate = new Date(props.date).toLocaleDateString();

  return (
    <div className='TournamentCard'>

      <div>
        <h2 className='text-xl font-bold'>{props.name}</h2>
        <p className='text-sm font-semibold text-primary'>{props.prizes}</p>
        <p className='text-sm text-muted-foreground'>{formattedDate}</p>
      </div>

      <Link href={`/tournament/${props.filename}`}>
        <Button size="iconsm">
          <ArrowRightIcon />
        </Button>
      </Link>
    </div>
  );
};
