import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SWRConfig } from "swr";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
	getAggregateTeamStatsByUuid,
	getGlickoHistoryByTeamUuidAndLadder,
	getLadderLeaderboardByCompetition,
	getLaddersByCompetition,
} from "@/api/bytefight";
import { LeaderboardDto, PlayerCompetitionDto, PublicPlayerDto } from "@/api/model";
import { CompetitionHistoryCard } from "../CompetitionHistoryCard";

vi.mock("@/api/bytefight", () => ({
	getAggregateTeamStatsByUuid: vi.fn(),
	getGlickoHistoryByTeamUuidAndLadder: vi.fn(),
	getLadderLeaderboardByCompetition: vi.fn(),
	getGetLadderLeaderboardByCompetitionUrl: (competition: string, ladder: string) =>
		`/leaderboard/${competition}/${ladder}`,
	getLaddersByCompetition: vi.fn(),
	getTeamStatsByTeamUuidAndLadder: vi.fn(),
}));
// jsdom does no layout, so give the chart a fixed size or it draws nothing
vi.mock("recharts", async (importOriginal) => {
	const actual = await importOriginal<typeof import("recharts")>();
	const { cloneElement } = await import("react");
	return {
		...actual,
		ResponsiveContainer: ({ children }: { children: React.ReactElement<{ width?: number; height?: number }> }) =>
			cloneElement(children, { width: 600, height: 300 }),
	};
});

const fetchLeaderboard = vi.mocked(getLadderLeaderboardByCompetition);
const fetchRecord = vi.mocked(getAggregateTeamStatsByUuid);
const fetchHistory = vi.mocked(getGlickoHistoryByTeamUuidAndLadder);
const allFetches = [fetchLeaderboard, fetchRecord, fetchHistory, vi.mocked(getLaddersByCompetition)];

const player = { uuid: "player-1", username: "tester" } as PublicPlayerDto;
const competitions: PlayerCompetitionDto[] = [
	{ competitionSlug: "comp-a", competitionName: "Competition A", teamUuid: "team-a", teamName: "Alpha" },
	{ competitionSlug: "comp-b", competitionName: "Competition B", teamUuid: "team-b", teamName: "Beta" },
];

const standing = (teamUuid: string, glicko: number, rank?: number) =>
	({ teamUuid, glicko, rank }) as LeaderboardDto;

function renderCard() {
	// a fresh cache per render, so one test's data can't leak into another
	return render(
		<SWRConfig value={{ provider: () => new Map(), shouldRetryOnError: false }}>
			<CompetitionHistoryCard player={player} competitions={competitions} />
		</SWRConfig>,
	);
}

async function openStats(team = "Alpha", competition = "Competition A") {
	const user = userEvent.setup();
	renderCard();
	await user.click(screen.getByRole("button", { name: `View stats for ${team} in ${competition}` }));
	return { user, dialog: screen.getByRole("dialog") };
}

const tile = (dialog: HTMLElement, label: string) =>
	within(dialog).getByText(label, { selector: "p" }).parentElement!.textContent;
const text = (dialog: HTMLElement) => dialog.textContent!.replace(/\s/g, "");

beforeEach(() => {
	allFetches.forEach((fetch) => fetch.mockReset());
	fetchLeaderboard.mockResolvedValue([standing("team-a", 1684.4, 7), standing("team-b", 1420, 31)]);
	fetchRecord.mockResolvedValue({
		competitionSlug: "comp-a", teamUuid: "team-a", matchesPlayed: 40, wins: 23, draws: 4, losses: 13,
	});
	vi.mocked(getLaddersByCompetition).mockResolvedValue([]);
	fetchHistory.mockResolvedValue({
		competitionSlug: "comp-a", teamUuid: "team-a", ladder: "ranked",
		glicko: [1500, 1550, 1600], epochSecond: [1790000000, 1790100000, 1790200000],
	});
});

describe("stats buttons on competition history", () => {
	it("adds one button per competition and fetches nothing until clicked", () => {
		renderCard();
		expect(screen.getAllByRole("button", { name: /^View stats for/ })).toHaveLength(2);
		allFetches.forEach((fetch) => expect(fetch).not.toHaveBeenCalled());
	});

	it("fetches for the competition and team that were clicked", async () => {
		const { dialog } = await openStats("Beta", "Competition B");
		expect(dialog).toHaveAccessibleName("Beta");
		expect(dialog).toHaveAccessibleDescription("Stats for Competition B");
		expect(fetchLeaderboard).toHaveBeenCalledWith("comp-b", "ranked");
		expect(getLaddersByCompetition).toHaveBeenCalledWith("comp-b");
		expect(fetchRecord).toHaveBeenCalledWith("team-b");
		expect(fetchHistory).toHaveBeenCalledWith("team-b", "ranked");
	});

	it("shows the new competition's standing after switching", async () => {
		const { user, dialog } = await openStats();
		await within(dialog).findByText("Rating");
		await user.keyboard("{Escape}");

		await user.click(screen.getByRole("button", { name: "View stats for Beta in Competition B" }));
		const next = screen.getByRole("dialog");
		await waitFor(() => expect(tile(next, "Rating")).toBe("Rating[1420]"));
		expect(tile(next, "Rank")).toBe("Rank#31");
	});
});

describe("stats modal contents", () => {
	it("shows rating, rank, record and the Elo line", async () => {
		const { dialog } = await openStats();
		await within(dialog).findByText("Rating");
		expect(tile(dialog, "Rating")).toBe("Rating[1684]");
		expect(tile(dialog, "Rank")).toBe("Rank#7");
		await waitFor(() => expect(text(dialog)).toContain("23W-4D-13L"));
		expect(text(dialog)).toContain("57.5%-10.0%-32.5%");
		await waitFor(() => expect(dialog.querySelector(".recharts-area-curve")).toBeInTheDocument());
	});

	it("shows an unrated team without a rating or rank", async () => {
		fetchLeaderboard.mockResolvedValue([standing("team-a", -1, 12)]);
		const { dialog } = await openStats();
		await within(dialog).findByText("Rating");
		expect(tile(dialog, "Rating")).toBe("Rating[???]");
		expect(tile(dialog, "Rank")).toBe("Rank#?");
	});

	it("says so when the team is not on the ranked leaderboard", async () => {
		fetchLeaderboard.mockResolvedValue([]);
		const { dialog } = await openStats();
		expect(await within(dialog).findByText("Not on the ranked leaderboard.")).toBeInTheDocument();
	});

	it("keeps the record visible if the leaderboard fails", async () => {
		fetchLeaderboard.mockRejectedValue(new Error("boom"));
		const { dialog } = await openStats();
		expect(await within(dialog).findByText("Failed to load rating and rank!")).toBeInTheDocument();
		await waitFor(() => expect(text(dialog)).toContain("23W-4D-13L"));
	});

	it("keeps the rating visible if history fails", async () => {
		fetchHistory.mockRejectedValue(new Error("boom"));
		const { dialog } = await openStats();
		expect(await within(dialog).findByText("An error occurred!")).toBeInTheDocument();
		await waitFor(() => expect(tile(dialog, "Rating")).toBe("Rating[1684]"));
	});

	it("shows loading states while requests are pending", async () => {
		fetchLeaderboard.mockReturnValue(new Promise(() => {}));
		fetchHistory.mockReturnValue(new Promise(() => {}));
		const { dialog } = await openStats();
		expect(within(dialog).getByText("Loading rating...")).toBeInTheDocument();
		expect(within(dialog).getByText("Loading...")).toBeInTheDocument();
	});
});
