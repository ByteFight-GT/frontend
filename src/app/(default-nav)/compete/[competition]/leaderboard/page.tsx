"use server";

import "./page.css";

import LeaderboardMain from "./components/LeaderboardMain";

export default async function LeaderboardPage({
  params,
}: {
  params: Promise<{ competition: string }>;
}) {
  const { competition } = await params;
  return <LeaderboardMain competitionSlug={competition} />;
}
