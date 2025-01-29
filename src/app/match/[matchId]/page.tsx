"use client";

import React from 'react';
import Renderer from '../components/Renderer';
import { useSearchParams, useParams } from 'next/navigation';


export default function MatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const playerOrder = searchParams.get('playerOrder');
  const matchStatus = searchParams.get('matchStatus');
  console.log("playerOrder", playerOrder);
  console.log("matchStatus", matchStatus);
  const matchId = params.matchId;

  return <Renderer matchId={matchId} playerOrder={playerOrder} matchStatus={matchStatus} showSelector={false} />;
}