"use client";

import { GenericPage } from "@/components/generic-page";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const DISCORD_INVITE_URL = "https://discord.gg/uakrHEcAaN";

const codeOfConductSections = [
  {
    title: "Community Expectations",
    body: [
      <>ByteFight works best when people can be ambitious without having to brace for disrespect. Treat competitors, organizers, volunteers, sponsors, and guests with patience and basic care.</>,
      <>If something makes the event feel unsafe, hostile, or exclusionary, reach out so organizers can respond. We will take reports seriously and involve only the people needed to handle the situation.</>,
      <>A strong competition is not just a scoreboard. It is also the shared trust that lets people learn in public, ask questions, and keep showing up.</>,
    ],
  },
  {
    title: "Respectful Conduct",
    body: [
      <>Do not harass, threaten, demean, stalk, dox, bully, or deliberately exclude people. This applies in event spaces, online spaces, team channels, and any place where ByteFight participation is happening.</>,
      <>If an organizer asks you to stop a behavior, stop it immediately. You can ask clarifying questions later; the first step is making room for the other person to feel safe.</>,
      <>Organizers may respond with warnings, removal from spaces, match or tournament penalties, disqualification, or future event restrictions depending on the situation.</>,
    ],
  },
  {
    title: "Platform And Game Integrity",
    body: [
      <>You may discover bugs in game logic, infrastructure, documentation, or tournament operations. Finding one is not a problem; hiding it or weaponizing it is.</>,
      <>Share potential security or fairness issues with organizers before discussing them publicly. Give us enough detail to reproduce the issue and enough time to protect the competition.</>,
      <>Using a bug to distort scrimmages, tournament outcomes, team privacy, platform availability, or submission validation may result in penalties up to disqualification.</>,
    ],
  },
  {
    title: "Fair Work",
    body: [
      <>Your bot, strategy, and submissions should follow the rules for your competition, course, and team. Do not present someone else&apos;s private work as your own or help another team do the same.</>,
      <>Private bot code should stay within the team that owns it unless the applicable rules explicitly say otherwise. Accidental or unused sharing can still create an unfair advantage.</>,
      <>Public tools and learning resources are welcome when they are genuinely public and do not contain another team&apos;s private bot logic. When in doubt, ask before using or sharing something.</>,
    ],
  },
];

export default function CodeOfConductPage() {
  return (
    <GenericPage
      variant="thin"
      titleEle="Code of Conduct"
      subtitleEle="Expectations for keeping ByteFight safe, fair, and welcoming."
    >
      <div className="my-6">
        <p className="text-lg leading-8 text-muted-foreground">
          ByteFight should be competitive, technical, and intense in the right
          ways. This code of conduct exists to protect the trust that makes
          good competition possible. For reports or questions, use Discord:{" "}
          <Link
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-medium text-inherit underline decoration-primary/70 decoration-2 underline-offset-4 transition-colors hover:bg-primary/10 hover:decoration-primary"
          >
            {DISCORD_INVITE_URL}
          </Link>
          .
        </p>
      </div>

      <Accordion
        type="multiple"
        defaultValue={codeOfConductSections.map((section) => section.title)}
        className="w-full"
      >
        {codeOfConductSections.map((section) => (
          <AccordionItem
            key={section.title}
            value={section.title}
            className="group"
          >
            <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
              <span className="transition-colors group-hover:text-primary">
                {section.title}
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 text-muted-foreground">
              {section.body.map((paragraph, index) => (
                <p key={index} className="leading-7">
                  {paragraph}
                </p>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </GenericPage>
  );
}
