import { readFile } from "node:fs/promises";
import ReactMarkdown from "react-markdown";
import schedule from "@/content/schedule.json";
import { GOOGLE_DRIVE_URL } from "@/constants";
import {
  outlineRehypePlugins,
  outlineRemarkPlugins,
} from "@/utils/markdownOutline";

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

async function loadQuickStartMarkdown(competition: string): Promise<string> {
  try {
    return await readFile(
      `${process.cwd()}/public/comps/${competition}/docs/quick_start.md`,
      "utf8",
    );
  } catch (error) {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT") {
      throw error;
    }
  }

  return readFile(`${process.cwd()}/public/quick-start.md`, "utf8");
}

export default async function QuickStartPage({ params }: QuickStartPageProps) {
  const { competition } = await params;
  const competitionSchedule = scheduleByCompetition[competition] ?? [];
  const markdown = await loadQuickStartMarkdown(competition);
  const scheduleMarkdown = (type: string, emptyMessage: string) => {
    const events = competitionSchedule.filter((event) => event.type === type);
    return events.length === 0
      ? emptyMessage
      : events
          .map(
            (event) =>
              `**${event.title} — ${event.date}**\n\n${event.description}`,
          )
          .join("\n\n");
  };
  const replacements: Record<string, string> = {
    "tournament-dates": scheduleMarkdown(
      "tournament",
      "Tournament dates are not listed yet for this competition.",
    ),
    "submission-locks": scheduleMarkdown(
      "deadline",
      "Submission lock dates are not listed yet for this competition.",
    ),
    "downloads-url": GOOGLE_DRIVE_URL,
    "resources-url": `/compete/${competition}/resources`,
    "join_team_url": `/compete/${competition}/join-team`,
    "docs-url": `/comps/${competition}/docs/resources/index.html`,
    "submissions-url": `/compete/${competition}/submissions`,
  };
  const quickStartMarkdown = markdown.replace(
    /\{\{(tournament-dates|submission-locks|downloads-url|resources-url|join_team_url|docs-url|submissions-url)\}\}/g,
    (_, key: string) => replacements[key],
  );

  return (
    <article className="font-family-normal prose dark:prose-invert mx-auto max-w-4xl px-4 py-10 [&_:is(h1,h2,h3,h4,h5,h6)]:scroll-mt-6 prose-code:before:content-none prose-code:after:content-none prose-code:text-[1em] prose-code:text-[hsl(var(--gold-light))]">
      <ReactMarkdown
        remarkPlugins={outlineRemarkPlugins}
        rehypePlugins={outlineRehypePlugins}
        components={{
          a: ({ href, children }) => {
            const newTab = href?.startsWith("https://") || href?.startsWith("/comps/");
            return (
              <a
                href={href}
                target={newTab ? "_blank" : undefined}
                rel={newTab ? "noopener noreferrer" : undefined}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {quickStartMarkdown}
      </ReactMarkdown>
    </article>
  );
}
