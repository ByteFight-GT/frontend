"use server";

import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/api/get";
import { CompetitionDto } from "@/api/model";
import { CompetitionOption } from "../../competitionOptions";
import { CompetitionSelector } from "./CompetitionSelector";
import { SidebarToggleButton } from "./SidebarToggleButton";


type CompeteMobileNavbarProps = {
  competition: CompetitionDto;
  competitionOptions: CompetitionOption[];
};
export async function CompeteMobileNavbar(props: CompeteMobileNavbarProps) {
  return (
    <header className="compete-navbar-container p-4 flex lg:hidden">
      <nav className="flex w-full items-center gap-4 text-xl lg:ml-6">
        <SidebarToggleButton />
        <Link
          className="flex-shrink-0 transition duration-100 hover:brightness-200"
          href="/home"
        >
          <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
        </Link>

        <CompetitionSelector competition={props.competition} competitionOptions={props.competitionOptions} />
      </nav>
    </header>
  );
}