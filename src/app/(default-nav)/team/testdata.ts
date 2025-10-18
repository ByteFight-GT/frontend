import { randomChoice } from "../util/util";

export const TESTDATA_glickoHistory = Array.from({ length: 150 }, (_, i) => ({
	glicko: 1500 + Math.random() * 200 - i * 5,
}));


export const TESTDATA_matchHistory = {
	page: {
		totalPages: 1,
	},
	content: Array.from({ length: 20 }, (_, i) => ({
		id: i,
		teamOneName: randomChoice(['Silicon Geese', 'best team', 'the byte fighers', 'presidnet jhon f kenedy', 'Team AAaAb']),
		teamOneId: randomChoice([0, 1, 3, 4, 5, 6]),
		teamTwoName: `<us>`,
		teamTwoId: 2,
		status: Math.random() < 0.4? 'TEAM_ONE_WIN' : (Math.random() < 0.9? 'TEAM_TWO_WIN' : 'DRAW'),
		submissionOneName: `subm A`,
		submissionTwoName: `subm B`,
		createdAt: new Date(Date.now() - i * 86400000 - 3600000).toISOString(),
		timesQueued: Math.floor(Math.random() * 5),
		reason: randomChoice(["Ladder", "Validation", "Tournament"]),
		map: randomChoice(['Map A', 'Map B', 'Map C']),
		processedAt: new Date(Date.now() - i * 86400000).toISOString(),
	}))
};