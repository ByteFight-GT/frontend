"use client";

import Link from "next/link";

import schedule from "@/content/schedule.json";
import { useCompetition } from "../components/CompetitionProvider";
import { DISCORD_INVITE_URL } from "@/constants";
import { CitrusIcon } from "lucide-react";

const getEventIcon = (type: string) => {
  switch (type) {
    case "registration":
      return "📝";
    case "ceremony":
      return "🎉";
    case "week":
      return "⚔️";
    case "deadline":
      return "⏰";
    case "tournament":
      return "🏆";
    case "info_session":
      return "💬";
    default:
      return "📅";
  }
};

export default function SchedulePage() {
  const { competition } = useCompetition();
  const competitionSlug = competition.slug;
  const schedule_comp = schedule[competitionSlug] ?? [];

  return (
    <div>
      <h1 className="compete-subpage-header">Schedule</h1>

      <div className="relative">
        {schedule_comp?.length? (
          <div className="space-y-8">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted" />
            {schedule_comp.map((event, index) => (
              <div key={index} className="relative flex items-start gap-6">
                <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                  <span className="text-lg">{getEventIcon(event.type)}</span>
                </div>

                <div
                  className={`
                  flex flex-col lg:flex-row justify-between gap-4 p-4 lg:p-6 rounded-lg bg-secondary flex-1 border shadow-sm 
                  ${event.emph ? "border-[hsl(var(--gold))]" : "border-border"}
                `}
                >
                  <div>
                    <h3
                      className={`font-mono text-2xl font-bold ${event.emph ? "text-primary" : ""}`}
                    >
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground">{event.description}</p>
                  </div>
                  <span
                    className={`font-mono text-nowrap text-xl ${event.emph ? "" : "text-muted-foreground"}`}
                  >
                    {event.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            
            <div className="flex flex-col justify-center gap-2 py-4">
              <CitrusIcon className="text-4xl mx-auto text-primary" />
              <p className="text-muted-foreground text-center">
                No schedule published for this competition.
              </p>
            </div>

            <p className="flex flex-col text-xs gap-2 mt-8 [&_i]:font-mono [&_i]:text-primary2">
              <i>hey... you...</i>
              <i>unfortunately, we dont have a schedule for this competition yet.</i>
              <i>but I will make it up to you.</i>
              <i>with my eternal wisdom... I will grant you one answer to any question...</i>
              <span>You: Really any question?</span>
              <i>any question. origins of reality and unprovable theorems, or all truth in existence.</i>
              <span className="italic">Your mind races as the possibilities unfold.</span>
              <span className="italic">The voices fall silent in the darkness.</span>
              <span className="italic">...</span>
              <span className="italic">Finally, you land upon a wonder which has echoed across humanity for millennia.</span>
              <span className="italic">Its resolution would be profound.</span>
              <span className="italic">The future of all mankind is about to change.</span>
              <span className="italic">This must be the one.</span>
              <span>You: Okay...</span>
              <span>You: is the {competition.name} competition still active?</span>
              <i>{String(competition.active === true)}</i>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
