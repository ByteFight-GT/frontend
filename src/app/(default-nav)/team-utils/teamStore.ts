 import { getMyCompetitionTeam } from '@/api/bytefight';
import { SelfTeamDto } from '@/api/model';
import { create } from 'zustand';

interface TeamState {
  teams: Record<string, SelfTeamDto>;
  teamIsLoading: boolean;
  error: string | null;

  fetchTeam: (competitionSlug: string) => Promise<void>;
  getTeam: (competitionSlug: string) => SelfTeamDto | null;
  hasTeam: (competitionSlug: string) => boolean;
  clearTeam: (competitionSlug: string) => void;
  clearAllTeams: () => void;
}

export const useTeamStore = create<TeamState>((set, get) => ({
  teams: {},
  teamIsLoading: true,
  error: null,

  fetchTeam: async (competitionSlug: string) => {
    const state = get();
    if (state.teams[competitionSlug]) return; // already cached

    set({ teamIsLoading: true, error: null });

    try {
      try {
        const team = await getMyCompetitionTeam(competitionSlug);

        set((state) => ({
          teams: {
            ...state.teams,
            [competitionSlug]: team
          },
          teamIsLoading: false
        }));
      } catch {
        // 404 → user has no team in this competition
        set((state) => {
          const { [competitionSlug]: _, ...rest } = state.teams;
          return { teams: rest, teamIsLoading: false };
        });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unknown error',
        teamIsLoading: false
      });
    }
  },

  getTeam: (competitionSlug: string) => {
    return get().teams[competitionSlug] ?? null;
  },

  hasTeam: (competitionSlug: string) => {
    return Boolean(get().teams[competitionSlug]);
  },

  clearTeam: (competitionSlug: string) => {
    set((state) => {
      const { [competitionSlug]: _, ...rest } = state.teams;
      return { teams: rest };
    });
  },

  clearAllTeams: () => {
    set({ teams: {} });
  }
}));


// // teamStore.ts
// import { getCurrentTeam } from '@/api/bytefight';
// import { SelfTeamDto } from '@/api/model';
// import { create } from 'zustand';

// interface TeamState {
//   team: SelfTeamDto | null;
//   hasTeam: boolean;
//   isLoading: boolean;
//   error: string | null;
//   fetchTeam: () => Promise<void>;
//   clearTeam: () => void;
// }

// export const useTeamStore = create<TeamState>((set) => ({
//   team: null,
//   hasTeam: false,
//   isLoading: false,
//   error: null,

//   fetchTeam: async () => {
//     set({ isLoading: true, error: null });
//     try {
//       try {
//         const result = await getCurrentTeam();

//         set({ 
//           team: result, 
//           hasTeam: true, 
//           error: null, 
//           isLoading: false 
//         });
//       } catch (e) {
//         set({
//           team: null,
//           hasTeam: false,
//           error: null,
//           isLoading: false
//         });
//       }
//     } catch (error) {
//       set({
//         error: error instanceof Error ? error.message : 'Unknown error',
//         isLoading: false
//       });
//     }
//   },

//   clearTeam: () => {
//     set({ team: null, hasTeam: false });
//   }
// }));