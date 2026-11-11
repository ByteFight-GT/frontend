import Link from "next/link";
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Download,
  FileArchive,
  FileText,
  Medal,
  Play,
  Rocket,
  Trophy,
  Upload,
  UserPlus,
} from "lucide-react";
import schedule from "@/content/schedule.json";
import { Button } from "@/components/";
import { GOOGLE_DRIVE_URL } from "@/constants";


type QuickStartPageProps = {
  params: Promise<{ competition: string }>;
};

type ScheduleEvent = {
  date: string;
  title: string;
  description: string;
  type: string;
};

const scheduleByCompetition = schedule as Record<string, ScheduleEvent[]>;

const setupSteps = [
  {
    title: "Create an account and team",
    description:
      "Sign up, then create or join a team from the competition sidebar. You need a team before you can submit a bot.",
    icon: UserPlus,
  },
  {
    title: "Install Python",
    description:
      "The setup docs use Python 3.10. Install Python, add it to PATH, and confirm your terminal can run Python before opening the client.",
    icon: Rocket,
  },
  {
    title: "Download the player files and client",
    description:
      "Download player_files.zip and the client build for your operating system. The bundle includes the sample bot, game code, and local docs.",
    icon: Download,
  },
  {
    title: "Start from the sample bot",
    description:
      "Copy the sample player into your own workspace. Your bot should implement bid and play, then return legal actions each turn.",
    icon: FileArchive,
  },
  {
    title: "Test locally",
    description:
      "Open the client, load your bot, and run local games against yourself, sample bots, or other bots you have written.",
    icon: Play,
  },
  {
    title: "Submit a zip",
    description:
      "Zip the files your bot needs, upload the zip from Submissions, and keep the validated bot selected as your current submission.",
    icon: Upload,
  },
];

const eligibilityItems = [
  "Create or join a team for the competition.",
  "Submit a bot before the relevant tournament submission lock.",
  "Keep a validated bot selected as the current submission.",
  "Upload a PDF resume from your Profile before eligibility checks.",
  "For the Final Tournament, a team needs at least one Georgia Tech student to be eligible.",
  "Teams made only of non-Georgia Tech students can compete in the Mid-Season Tournament, but not the Final Tournament.",
  "Developer or TA bot teams are excluded from official tournaments and prizes.",
];

export default async function QuickStartPage({ params }: QuickStartPageProps) {
  const { competition } = await params;
  const competitionSchedule = scheduleByCompetition[competition] ?? [];
  const tournamentEvents = competitionSchedule.filter(
    (event) => event.type === "tournament",
  );
  const deadlineEvents = competitionSchedule.filter(
    (event) => event.type === "deadline",
  );
  const docsPath = `/comps/${competition}/docs/resources/index.html`;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-10">
      <header className="space-y-3">
        <p className="font-mono text-sm uppercase text-muted-foreground">
          Getting started
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight">
          Build and submit your first ByteFight bot
        </h1>
        <p className="text-lg leading-7 text-muted-foreground">
          Follow this path from a fresh machine to a submitted bot. The
          tournament format, deadlines, and eligibility checklist are included
          below so everything needed to compete is in one place.
        </p>
      </header>

      <section aria-labelledby="workflow-heading" className="space-y-6">
        <h2 id="workflow-heading" className="text-2xl font-bold">
          Start-to-submit workflow
        </h2>
        <ol className="space-y-6 border-l border-border pl-6">
          {setupSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative space-y-2">
                <span className="absolute -left-[2.15rem] flex h-8 w-8 items-center justify-center rounded-full border border-primary bg-background font-mono text-sm font-bold text-primary">
                  {index + 1}
                </span>
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold">{step.title}</h3>
                </div>
                <p className="leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        aria-labelledby="python-heading"
        className="space-y-4 rounded-lg border border-border bg-secondary p-6"
      >
        <h2 id="python-heading" className="text-2xl font-bold">
          Check your Python install
        </h2>
        <p className="leading-7 text-muted-foreground">
          After installing Python, open a terminal and make sure one of these
          commands works before moving on to the client.
        </p>
        <pre className="overflow-x-auto rounded-md bg-background p-4 text-sm">
          <code>{`python --version
python -m pip install --upgrade pip

# Windows launcher alternative
py --version
py -m pip install --upgrade pip`}</code>
        </pre>
      </section>

      <section aria-labelledby="tournament-heading" className="space-y-6">
        <div>
          <h2 id="tournament-heading" className="text-2xl font-bold">
            Tournament format and deadlines
          </h2>
          <p className="mt-2 leading-7 text-muted-foreground">
            Keep these rules and dates in mind while preparing your submission.
          </p>
        </div>

        <div className="space-y-6 border-l border-border pl-6">
          <article className="space-y-2">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">Bracket format</h3>
            </div>
            <p className="leading-7 text-muted-foreground">
              Official tournaments use a double-elimination bracket. Teams are
              seeded from ranked ladder position before the tournament, and
              higher seeds may receive byes.
            </p>
          </article>

          <article className="space-y-2">
            <div className="flex items-center gap-2">
              <Medal className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">Match sets</h3>
            </div>
            <p className="leading-7 text-muted-foreground">
              A tournament matchup can include multiple games. Results are
              shown in the bracket once the tournament is live or completed.
            </p>
          </article>

          <article className="space-y-2">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">Tournament dates</h3>
            </div>
            {tournamentEvents.length === 0 ? (
              <p className="leading-7 text-muted-foreground">
                Tournament dates are not listed yet for this competition.
              </p>
            ) : (
              <div className="space-y-4">
                {tournamentEvents.map((event) => (
                  <div key={event.title} className="space-y-1">
                    <p className="font-bold">
                      {event.title} — <span className="font-mono text-primary">{event.date}</span>
                    </p>
                    <p className="leading-7 text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="space-y-2">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">Submission locks</h3>
            </div>
            {deadlineEvents.length === 0 ? (
              <p className="leading-7 text-muted-foreground">
                Submission lock dates are not listed yet for this competition.
              </p>
            ) : (
              <div className="space-y-4">
                {deadlineEvents.map((event) => (
                  <div key={event.title} className="space-y-1">
                    <p className="font-bold">
                      {event.title} — <span className="font-mono text-primary">{event.date}</span>
                    </p>
                    <p className="leading-7 text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <p className="leading-7 text-muted-foreground">
              New bot uploads close at the listed lock time. After that, use
              only already submitted and validated bots for tournament play.
            </p>
          </article>
        </div>
      </section>

      <section
        id="eligibility-checklist"
        aria-labelledby="eligibility-heading"
        className="space-y-4"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <h2 id="eligibility-heading" className="text-2xl font-bold">
            Eligibility checklist
          </h2>
        </div>
        <ul className="space-y-3 border-l border-border pl-6 leading-7 text-muted-foreground">
          {eligibilityItems.map((item) => (
            <li key={item} className="flex gap-3">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="next-steps-heading" className="space-y-4">
        <h2 id="next-steps-heading" className="text-2xl font-bold">
          Ready to compete?
        </h2>
        <div className="flex flex-col items-start gap-3">
          <Button asChild>
            <a href={GOOGLE_DRIVE_URL} target="_blank" rel="noopener noreferrer">
              <Download />
              Open downloads
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={docsPath} target="_blank" rel="noopener noreferrer">
              <BookOpen />
              Open competition docs
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href={`/compete/${competition}/submissions`}>
              <Upload />
              Go to submissions
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/profile">
              <FileText />
              Upload resume
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
