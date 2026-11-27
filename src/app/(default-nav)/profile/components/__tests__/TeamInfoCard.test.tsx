import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SWRConfig } from "swr";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getCurrentTeam, getGlickoHistory } from "@/api/bytefight";
import { TeamInfoCard } from "../TeamInfoCard";
import { makeTeam } from "./fixtures";

vi.mock("@/api/bytefight", () => ({
	getCurrentTeam: vi.fn(),
	getGlickoHistory: vi.fn(),
}));
// needs the Next router and has nothing to do with stats
vi.mock("../../../team/v2/LeaveTeam", () => ({ LeaveTeam: () => null }));

const fetchTeam = vi.mocked(getCurrentTeam);

function renderCard() {
	return render(
		<SWRConfig value={{ provider: () => new Map(), shouldRetryOnError: false }}>
			<TeamInfoCard />
		</SWRConfig>,
	);
}

const statsButton = () => screen.queryByRole("button", { name: "View Stats" });

beforeEach(() => {
	fetchTeam.mockReset();
	vi.mocked(getGlickoHistory).mockResolvedValue([]);
});

describe("TeamInfoCard stats button", () => {
	it("opens the stats for the loaded team", async () => {
		fetchTeam.mockResolvedValue(makeTeam({ uuid: "loaded-team", name: "Loaded Team" }));
		const user = userEvent.setup();
		renderCard();

		await user.click(await screen.findByRole("button", { name: "View Stats" }));

		expect(screen.getByRole("dialog")).toHaveAccessibleDescription("Loaded Team");
		expect(getGlickoHistory).toHaveBeenCalledWith("loaded-team");
	});

	it("is hidden while the team is loading", () => {
		fetchTeam.mockReturnValue(new Promise(() => {}));
		renderCard();
		expect(screen.getByText("Loading team...")).toBeInTheDocument();
		expect(statsButton()).not.toBeInTheDocument();
	});

	it("is hidden when the user has no team", async () => {
		fetchTeam.mockRejectedValue(Object.assign(new Error("none"), { status: 404 }));
		renderCard();
		expect(await screen.findByText("Not part of a team.")).toBeInTheDocument();
		expect(statsButton()).not.toBeInTheDocument();
	});

	it("is hidden when the team fails to load", async () => {
		fetchTeam.mockRejectedValue(Object.assign(new Error("server"), { status: 500 }));
		renderCard();
		expect(await screen.findByText("Failed to load team information!")).toBeInTheDocument();
		expect(statsButton()).not.toBeInTheDocument();
	});
});
