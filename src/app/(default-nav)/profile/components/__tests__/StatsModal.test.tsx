import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SWRConfig } from "swr";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getGlickoHistory } from "@/api/bytefight";
import { SelfTeamDto } from "@/api/model";
import { StatsModal } from "../StatsModal";
import { makeTeam } from "./fixtures";

vi.mock("@/api/bytefight", () => ({ getGlickoHistory: vi.fn() }));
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

const fetchHistory = vi.mocked(getGlickoHistory);

function renderModal(team: SelfTeamDto = makeTeam()) {
	// a fresh cache per render, so one test's history can't leak into another
	return render(
		<SWRConfig value={{ provider: () => new Map(), shouldRetryOnError: false }}>
			<StatsModal team={team} />
		</SWRConfig>,
	);
}

async function openModal(team?: SelfTeamDto) {
	const user = userEvent.setup();
	renderModal(team);
	await user.click(screen.getByRole("button", { name: "View Stats" }));
	return { user, dialog: screen.getByRole("dialog") };
}

/** text of the tile labelled "Rating" or "Rank" */
const tile = (dialog: HTMLElement, label: string) =>
	within(dialog).getByText(label, { selector: "p" }).parentElement!.textContent;

/** whole record card as text, since values are split across several spans */
const record = (dialog: HTMLElement) =>
	within(dialog).getByText("Record").parentElement!.textContent!.replace(/\s/g, "");

const barWidths = (dialog: HTMLElement) =>
	["wins", "draws", "losses"].map(
		(kind) => dialog.querySelector<HTMLElement>(`.wdl-line-segment.${kind}`)?.style.width,
	);

beforeEach(() => {
	fetchHistory.mockReset();
	fetchHistory.mockResolvedValue([]);
});

describe("StatsModal opening and closing", () => {
	it("is closed at first and does not fetch history", () => {
		renderModal();
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		expect(fetchHistory).not.toHaveBeenCalled();
	});

	it("opens with an accessible title and the team name", async () => {
		const { dialog } = await openModal();
		expect(dialog).toHaveAccessibleName("Team Stats");
		expect(dialog).toHaveAccessibleDescription("Test Team");
	});

	it("closes with the close button", async () => {
		const { user, dialog } = await openModal();
		await user.click(within(dialog).getByRole("button", { name: "Close" }));
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("closes with Escape, returns focus, and can be reopened", async () => {
		const { user } = await openModal();
		const trigger = screen.getByText("View Stats");

		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		await waitFor(() => expect(trigger).toHaveFocus());

		await user.click(trigger);
		expect(screen.getByRole("dialog")).toBeInTheDocument();
	});
});

describe("StatsModal rating and rank", () => {
	it("shows the rating rounded to a whole number, and the rank", async () => {
		const { dialog } = await openModal();
		expect(tile(dialog, "Rating")).toBe("Rating[1684]");
		expect(tile(dialog, "Rank")).toBe("Rank#7");
	});

	it("shows Unrated and hides any rank for an unrated team", async () => {
		const { dialog } = await openModal(makeTeam({ glicko: -1, rank: 12 }));
		expect(tile(dialog, "Rating")).toBe("Rating[Unrated]");
		expect(tile(dialog, "Rank")).toBe("Rank#?");
	});
});

describe("StatsModal record", () => {
	it("shows counts, percentages, total and proportional bar", async () => {
		const { dialog } = await openModal();
		expect(record(dialog)).toContain("23W-4D-13L");
		expect(record(dialog)).toContain("57.5%-10.0%-32.5%");
		expect(record(dialog)).toContain("40Matches");
		const [wins, draws, losses] = barWidths(dialog).map((width) => parseFloat(width!));
		expect(wins).toBeCloseTo(57.5);
		expect(draws).toBeCloseTo(10);
		expect(losses).toBeCloseTo(32.5);
	});

	it("handles zero matches without dividing by zero", async () => {
		const { dialog } = await openModal(
			makeTeam({ matchesPlayed: 0, numberWins: 0, numberDraws: 0, numberLosses: 0 }),
		);
		expect(record(dialog)).toContain("0.0%-0.0%-0.0%");
		expect(record(dialog)).not.toContain("NaN");
		expect(within(dialog).getByText("No matches played yet!")).toBeInTheDocument();
		expect(barWidths(dialog)).toEqual([undefined, undefined, undefined]);
	});

	it("rounds repeating percentages to one decimal", async () => {
		const { dialog } = await openModal(
			makeTeam({ matchesPlayed: 3, numberWins: 1, numberDraws: 1, numberLosses: 1 }),
		);
		expect(record(dialog)).toContain("33.3%-33.3%-33.3%");
	});

	it("handles an all-wins record", async () => {
		const { dialog } = await openModal(
			makeTeam({ matchesPlayed: 5, numberWins: 5, numberDraws: 0, numberLosses: 0 }),
		);
		expect(record(dialog)).toContain("100.0%-0.0%-0.0%");
		expect(barWidths(dialog)).toEqual(["100%", "0%", "0%"]);
	});
});

describe("StatsModal Elo history", () => {
	it("requests history for this team when opened", async () => {
		await openModal(makeTeam({ uuid: "another-team" }));
		expect(fetchHistory).toHaveBeenCalledWith("another-team");
	});

	it("draws a line through the returned history", async () => {
		fetchHistory.mockResolvedValue([
			{ glicko: 1600, saveDate: "2026-10-09T00:00:00Z" },
			{ glicko: 1500, saveDate: "2026-10-01T00:00:00Z" },
			{ glicko: 1550, saveDate: "2026-10-05T00:00:00Z" },
		]);
		const { dialog } = await openModal();

		await waitFor(() =>
			expect(dialog.querySelector(".recharts-area-curve")).toBeInTheDocument(),
		);
		expect(within(dialog).getByText("# of Matches Ago")).toBeInTheDocument();
	});

	it("shows a loading state while history is pending", async () => {
		fetchHistory.mockReturnValue(new Promise(() => {}));
		const { dialog } = await openModal();
		expect(within(dialog).getByText("Loading...")).toBeInTheDocument();
	});

	it("shows an error but keeps the other stats if history fails", async () => {
		fetchHistory.mockRejectedValue(new Error("boom"));
		const { dialog } = await openModal();
		expect(await within(dialog).findByText("An error occurred!")).toBeInTheDocument();
		expect(record(dialog)).toContain("23W-4D-13L");
		expect(tile(dialog, "Rank")).toBe("Rank#7");
	});

	it("leaves the loading state for a team with no history", async () => {
		const { dialog } = await openModal();
		await waitFor(() =>
			expect(within(dialog).queryByText("Loading...")).not.toBeInTheDocument(),
		);
		expect(within(dialog).queryByText("An error occurred!")).not.toBeInTheDocument();
	});
});
