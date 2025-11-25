"use client";

import { GenericPage } from "@/components/generic-page";
import Link from "next/link";

export default function SchedulePage() {
  const scheduleEvents = [
    {
      date: "Dec 1, 2025",
      title: "Registration Opens",
      description: "Registration opens for the Spring 2026 competition!",
      type: "registration",
    },
    {
      date: "Feb, TBD",
      title: "Info Session",
      description:
        "Meet sponsors, drop off resumes, and get information about prizes, the games, and more!",
      type: "ceremony",
    },
    {
      date: "Mar 6",
      title: "Opening Ceremony",
      description: "Official start of the ByteFight 2026 competition season. Good Luck!!",
      type: "ceremony",
      emph: true,
    },
    {
      date: "Mar 6 - 13",
      title: "Week 1",
      description: "First week of competitive matches",
      type: "week",
    },
    {
      date: "Mar 13 - 19",
      title: "Week 2",
      description: "Second week of competitive matches",
      type: "week",
    },
    {
      date: "Mar 19, 8pm EST",
      title: "Submissions Locked for Mid-Season Tournament",
      description: "Deadline for bot submissions before mid-season tournament",
      type: "deadline",
    },
    {
      date: "Mar 20",
      title: "Mid-Season Tournament",
      description: "Mid-season tournament",
      type: "tournament",
      emph: true,
    },
    {
      date: "Mar 20 - 27",
      title: "Week 3",
      description: "Third week of competitive matches",
      type: "week",
    },
    {
      date: "Mar 27 - Apr 2",
      title: "Week 4",
      description: "Fourth week of competitive matches",
      type: "week",
    },
    {
      date: "Apr 2, 8pm EST",
      title: "Final Submissions Due",
      description: "Deadline for bot submissions before final tournament",
      type: "deadline",
    },
    {
      date: "Apr 3",
      title: "Final Tournament and Conference",
      description: "Top eligible teams by rating will be invited to the championship tournament and closing ceremony!",
      type: "tournament",
      emph: true,
    },
  ];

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
      default:
        return "📅";
    }
  };

  return (
    <GenericPage
    variant="thin"
    titleEle="Schedule"
    subtitleEle="Important dates and events for the Spring 2026 ByteFight competition season!">
      <div className="relative">

        {/* the vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted" />

        <div className="space-y-8">
          {scheduleEvents.map((event, index) => (
            <div key={index} className="relative flex items-start gap-6">
              <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                <span className="text-lg">{getEventIcon(event.type)}</span>
              </div>

              <div className={`
                flex flex-col lg:flex-row justify-between gap-4 p-4 rounded-lg bg-[hsl(var(--secondary-background))] flex-1 border shadow-sm 
                ${event.emph? 'border-[hsl(var(--gold))]' : 'border-border'}
              `}>
                <div>
                  <h3 className={`font-mono text-2xl font-bold ${event.emph? 'text-primary' : ''}`}>{event.title}</h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
                <span className={`font-mono text-nowrap text-xl ${event.emph? '' : 'text-muted-foreground'}`}>
                  {event.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[hsl(var(--secondary-background))] p-8 rounded-lg shadow-sm mt-8">
        <h3 className="text-4xl font-bold text-center text-muted-foreground">More... ByteFight...</h3>
        <p className="text-center text-muted-foreground mt-2">
          ByteFight is here to stay! Stay tuned for competitions each year, as well as any mini competitions we host in collaboration with GT classes.
          <br />
          For more updates, join our&nbsp;
          <Link
          href="https://discord.gg/uakrHEcAaN"
          target="_blank"
          rel="noopener noreferrer">
            <span className="text-[hsl(var(--complementary))]">
              Discord
            </span>
          </Link>!
        </p>
      </div>
    </GenericPage>
  );
}
