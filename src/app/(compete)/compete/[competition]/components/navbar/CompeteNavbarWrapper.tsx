"use server";

import type { CompetitionDto } from "@/api/model";
import type { CompetitionOption } from "../../../competitionOptions";
import { CompeteNavbar } from "./CompeteNavbar";
import { CompeteMobileNavbar } from "./CompeteMobileNavbar";

export type CompeteNavbarProps = {
  competition: CompetitionDto;
  competitionOptions: CompetitionOption[];
};

export async function CompeteNavbarWrapper(props: CompeteNavbarProps) {
  return <>
    <CompeteMobileNavbar {...props} />
    <CompeteNavbar {...props} />
  </>
}
