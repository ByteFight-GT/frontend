import React from 'react';
import Renderer from '../components/Renderer';

interface MatchPageProps {
  params: Promise<{ matchId: string }>;
}

export default async function MatchPage({params}: MatchPageProps) {
  const { matchId } = await params;
  return <Renderer matchId={matchId} showSelector={false} />;
}