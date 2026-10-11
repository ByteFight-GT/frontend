const SEARCH_LOCALE = "en-US";

export function filterLeaderboardByTeamName<T extends { teamName: string }>(
  rows: T[],
  searchTeamName: string,
): T[] {
  const query = searchTeamName.trim().toLocaleLowerCase(SEARCH_LOCALE);
  if (!query) {
    return rows;
  }
  return rows.filter((team) =>
    team.teamName.toLocaleLowerCase(SEARCH_LOCALE).includes(query),
  );
}
