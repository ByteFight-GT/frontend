"use client";

import Link from "next/link";

import schedule from "@/content/schedule.json";
import { useCompetition } from "../components/CompetitionProvider";
import { DISCORD_INVITE_URL } from "@/constants";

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
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const schedule_comp = schedule[competitionSlug] ?? [];

  return (
    <div>
      <div className="relative">
        {/* the vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted" />

        <div className="space-y-8">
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
      </div>

      <div className="bg-secondary p-8 rounded-lg shadow-sm mt-8">
        <h3 className="text-4xl font-bold text-center text-muted-foreground">
          More... ByteFight...
        </h3>
        <p className="text-center text-muted-foreground mt-2">
          ByteFight is here to stay! Stay tuned for competitions each year, as
          well as any mini competitions we host in collaboration with GT
          classes.
          <br />
          For more updates, join our&nbsp;
          <Link
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="text-[hsl(var(--complementary))]">Discord</span>
          </Link>
          !
        </p>
      </div>
    </div>
  );
}
