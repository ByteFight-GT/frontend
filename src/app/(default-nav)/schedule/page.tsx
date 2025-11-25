"use client";

import { GenericPage } from "@/components/generic-page";
import { Card, CardContent } from "@/components/ui/card";

export default function SchedulePage() {
  const scheduleEvents = [
    {
      date: "December 1",
      title: "Registration Opens",
      description: "Teams can begin registering for the competition",
      type: "registration",
    },
    {
      date: "February, TBD",
      title: "Info Session",
      description:
        "Meet sponsors, drop off resumes, and get information about prizes, the games, and more!",
      type: "ceremony",
    },
    {
      date: "March 6",
      title: "Opening Ceremony",
      description: "Official start of the ByteFight 2026 competition season",
      type: "ceremony",
    },
    {
      date: "March 6 - March 13",
      title: "Week 1",
      description: "First week of competitive matches",
      type: "week",
    },
    {
      date: "March 13 - March 19",
      title: "Week 2",
      description: "Second week of competitive matches",
      type: "week",
    },
    {
      date: "March 19, 8 PM",
      title: "Submissions Locked for Mid Season Tournament",
      description: "Deadline for bot submissions before mid-season tournament",
      type: "deadline",
    },
    {
      date: "March 20",
      title: "Mid Season Tournament",
      description: "Mid-season tournament",
      type: "tournament",
    },
    {
      date: "March 20 - March 27",
      title: "Week 3",
      description: "Third week of competitive matches",
      type: "week",
    },
    {
      date: "March 27 - April 2",
      title: "Week 4",
      description: "Fourth week of competitive matches",
      type: "week",
    },
    {
      date: "April 2, 8 PM",
      title: "Submissions Locked for Final Tournament",
      description: "Deadline for bot submissions before final tournament",
      type: "deadline",
    },
    {
      date: "April 3",
      title: "Final Conference and Final Tournament",
      description: "Championship tournament and closing ceremony",
      type: "tournament",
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
    subtitleEle="Important dates and events for the main ByteFight competition season!">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20"></div>

        <div className="space-y-8">
          {scheduleEvents.map((event, index) => (
            <div key={index} className="relative flex items-start gap-6">
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-background border-4 border-primary rounded-full flex items-center justify-center">
                <span className="text-2xl">{getEventIcon(event.type)}</span>
              </div>

              {/* Event card */}
              <Card className="flex-1 border-2 shadow-sm transition-transform duration-300">
                <CardContent className="p-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold">{event.title}</h3>
                    <span className="text-sm font-medium text-muted-foreground bg-background/50 px-3 py-1 rounded-full">
                      {event.date}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </GenericPage>
  );
}
