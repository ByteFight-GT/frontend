import { GenericPage } from "@/components/generic-page";

import './page.css';
import Link from "next/link";
import { getAllCompetitions } from "@/api/bytefight";

export default async function CompetitionsPage() {
  const competitions = await getAllCompetitions();

  console.log(competitions)

  return (
    <GenericPage variant="thin" titleEle="Competitions">
      MAIN COMPETITIONS PAGE!
      {competitions.map((c) => (
        <>
          <br />
          <Link key={c.slug} href={`/compete/${c.slug}`}>{c.name}</Link>
        </>
      ))}
    </GenericPage>
  )
}