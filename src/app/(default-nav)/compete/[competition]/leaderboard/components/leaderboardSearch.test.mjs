import assert from "node:assert/strict";
import test from "node:test";

import { filterLeaderboardByTeamName } from "./leaderboardSearch.ts";

const rows = [
  { teamName: "Alpha Wolves", teamQuote: "beta quote" },
  { teamName: "Alphabet Soup", teamQuote: "" },
  { teamName: "Beta Bears", teamQuote: "alpha is only in the quote" },
];

test("blank search returns every row", () => {
  assert.deepEqual(filterLeaderboardByTeamName(rows, "   "), rows);
});

test("search is a case-insensitive substring of the team name", () => {
  assert.deepEqual(
    filterLeaderboardByTeamName(rows, "  aLpHa ").map((row) => row.teamName),
    ["Alpha Wolves", "Alphabet Soup"],
  );
});

test("search does not look at the quote", () => {
  assert.deepEqual(
    filterLeaderboardByTeamName(rows, "alpha is only").map((row) => row.teamName),
    [],
  );
});
