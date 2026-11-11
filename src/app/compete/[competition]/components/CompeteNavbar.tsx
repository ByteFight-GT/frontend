"use server";

import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/api/get";
import { CompetitionDto } from "@/api/model";
import { ProfileDropdown } from "@/components";
import { MobileNavMenu } from "@/components/Navbar/MobileNavMenu";
import { CompetitionOption } from "../../competitionOptions";
import { CompetitionSelector } from "./CompetitionSelector";
import { SidebarToggleButton } from "./SidebarToggleButton";


type CompeteNavbarProps = {
  competition: CompetitionDto;
  competitionOptions: CompetitionOption[];
};
export async function CompeteNavbar(props: CompeteNavbarProps) {
  const userSession = await getSession();

  return (
    <header className="compete-navbar-container p-2 pl-4 hidden lg:flex">
      <nav className="flex w-full items-center gap-4 text-xl">
        <SidebarToggleButton />
        <Link
          className="flex items-center gap-x-2 font-bold text-primary transition duration-100 hover:brightness-200"
          href="/home"
        >
          <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
          ByteFight
        </Link>

        <CompetitionSelector competition={props.competition} competitionOptions={props.competitionOptions} />

        <div className="hidden items-center gap-4 text-muted-foreground lg:flex ml-auto">
          <ProfileDropdown session={userSession} />
        </div>

        <MobileNavMenu session={userSession} />
      </nav>
    </header>
  );
}