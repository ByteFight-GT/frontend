"use server";

import Link from "next/link";
import Image from "next/image";
import { CompetitionSelector } from "./CompetitionSelector";
import { getSession } from "@/api/get";
import { NotificationBell } from "@/components/Notifications";
import { SidebarToggleButton } from "./SidebarToggleButton";
import { type CompeteNavbarProps } from "./CompeteNavbarWrapper";


export async function CompeteMobileNavbar(props: CompeteNavbarProps) {
  const userSession = await getSession();

  return (
    <header className="compete-navbar-container p-4 flex lg:hidden">
      <nav className="flex w-full items-center gap-4 text-xl lg:ml-6">
        <SidebarToggleButton />
        <Link
          className="flex-shrink-0 transition duration-100 hover:brightness-200"
          href="/home"
        >
          <Image src="/logo.png" alt="ByteFight Logo" width={32} height={32} />
        </Link>

        <CompetitionSelector competition={props.competition} competitionOptions={props.competitionOptions} />

        {userSession.isAuthenticated && (
          <div className="ml-auto">
            <NotificationBell triggerClassName="bg-transparent hover:bg-transparent hover:text-primary" />
          </div>
        )}
      </nav>
    </header>
  );
}