import { GenericPage } from "@/components/generic-page";

import './page.css';
import Link from "next/link";

export default function CompetitionsPage() {
  return (
    <GenericPage variant="thin" titleEle="Competitions">
      MAIN COMPETITIONS PAGE!
      test links:
      <br />
      <Link href="/compete/competition-1">Competition 1</Link>
      <br />
      <Link href="/compete/competition-2">Competition 2</Link>
    </GenericPage>
  )
}