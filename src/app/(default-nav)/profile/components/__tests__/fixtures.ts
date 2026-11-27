import { SelfTeamDto } from "@/api/model";

export function makeTeam(overrides: Partial<SelfTeamDto> = {}): SelfTeamDto {
	return {
		uuid: "team-uuid-1",
		name: "Test Team",
		quote: "A quote",
		displayMembers: true,
		glicko: 1684.4,
		rank: 7,
		matchesPlayed: 40,
		numberWins: 23,
		numberDraws: 4,
		numberLosses: 13,
		numberOfPlayers: 3,
		type: "NORMAL" as SelfTeamDto["type"],
		creationDateTime: "2026-09-01T12:00:00",
		lastModifiedDate: "2026-11-20T12:00:00",
		isDeleted: false,
		...overrides,
	};
}
