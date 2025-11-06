"use client";

import { Card, CardContent } from "@/components/ui/card";

export default function SchedulePage() {
  const scheduleEvents = [
    {
      date: "December 1",
      title: "Registration Starts",
      description: "Teams can begin registering for the competition",
      type: "registration",
    },
    {
      date: "February, TBD",
      title: "Info Session",
      description: "Meet sponsors, drop off resumes, and get information about prizes, the games, and more!",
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
      description:
        "Final deadline for bot submissions before mid-season tournament",
      type: "deadline",
    },
    {
      date: "March 20",
      title: "Mid Season Tournament",
      description: "Mid-season championship tournament",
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
      description:
        "Final deadline for bot submissions before mid-season tournament",
      type: "deadline",
    },
    {
      date: "April 3rd",
      title: "Final Conference and Final Tournament",
      description: "Championship tournament and closing ceremony",
      type: "tournament",
    },
  ];

  const getEventColor = (type: string) => {
    switch (type) {
      case "registration":
        return "border-blue-500 bg-blue-50 dark:bg-blue-950";
      case "ceremony":
        return "border-purple-500 bg-purple-50 dark:bg-purple-950";
      case "week":
        return "border-green-500 bg-green-50 dark:bg-green-950";
      case "deadline":
        return "border-orange-500 bg-orange-50 dark:bg-orange-950";
      case "tournament":
        return "border-red-500 bg-red-50 dark:bg-red-950";
      default:
        return "border-gray-500 bg-gray-50 dark:bg-gray-950";
    }
  };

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
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Competition Schedule
          </h1>
        </div>
        <p className="leading-7">
          Important dates and events for the ByteFight competition season.
        </p>
      </div>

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
              <Card
                className={`flex-1 border-2 ${getEventColor(
                  event.type
                )} shadow-sm hover:scale-105 transition-transform duration-300`}
              >
                <CardContent className="p-6">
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

      {/* Legend */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-6">Event Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">📝</span>
            <span className="text-sm">Registration</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🎉</span>
            <span className="text-sm">Ceremony</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">⚔️</span>
            <span className="text-sm">Competition Week</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">⏰</span>
            <span className="text-sm">Deadline</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🏆</span>
            <span className="text-sm">Tournament</span>
          </div>
        </div>
      </div>
    </div>
  );
}
