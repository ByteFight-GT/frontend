"use client";

import { useEffect } from "react";
import AOS from "aos";

import "aos/dist/aos.css";

import { SponsorSection } from "@/app/(landing-nav)/sections/sponsor-section";
import { MillenniumInfoSection } from "@/app/(landing-nav)/sections/millennium-info-section";
import { InfoBlockSection } from "@/app/(landing-nav)/sections/infoblock-section";
import { CodeBlockSection } from "./sections/codeblock-section";
import { PlayOtherBotsSection } from "./sections/other-bots-section";
import { PrizesSection } from "./sections/prizes-section";
import { HostsSection } from "./sections/hosts-section";

export default function LandingPageInfo() {
  useEffect(() => {
    AOS.init({ disable: "mobile" });
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 lg:gap-16 px-6 lg:px-12 text-center xl:text-left mt-12 lg:mt-16 xl:mt-20 w-full pb-16 lg:pb-0 overflow-hidden">
      <hr />

      <MillenniumInfoSection />

      <hr />

      <SponsorSection />

      <hr />

      <InfoBlockSection />

      <hr />

      <PrizesSection />

      {/*
				<span className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center mt-16 md:mt-20 lg:mt-24 text-zinc-400">PAST CHALLENGE:</span>
				<h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary font-bold text-center mt-2">Snake Game</h2>
			*/}

      <hr />

      <CodeBlockSection />

      <hr />

      <PlayOtherBotsSection />

      {/* <hr />

			<HostsSection /> */}
    </div>
  );
}
