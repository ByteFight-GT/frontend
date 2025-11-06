"use server";

import { getSession } from "@/api/get";
import { WidescreenMenu } from "./widescreen-menu";

/** sitewide top navbar. specify onLandingPage for stronger colors/styling that look better on the front page. */
export default async function Navbar() {
  const userSession = await getSession();

  return (
    <div className="mb-[var(--navbar-bottomMargin)] pt-[var(--navbar-topMargin)]">
      <header
      className={`
        bg-background/90 landing-navbar-shadow
        border z-50 flex items-center rounded-xl backdrop-blur-md border-gold-gradient text-xl w-fit mx-auto
			`}>
        <WidescreenMenu session={userSession} />
      </header>
    </div>
  );
}
