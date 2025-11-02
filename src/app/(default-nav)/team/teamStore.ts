// teamStore.ts
import { getCurrentTeam } from '@/api/bytefight';
import { SelfTeamDto } from '@/api/model';
import { create } from 'zustand';

interface TeamState {
  team: SelfTeamDto | null;
  hasTeam: boolean;
  isLoading: boolean;
  error: string | null;
  fetchTeam: () => Promise<void>;
  clearTeam: () => void;
}

export const useTeamStore = create<TeamState>((set) => ({
  team: null,
  hasTeam: false,
  isLoading: false,
  error: null,

  fetchTeam: async () => {
    set({ isLoading: true, error: null });
    try {
      try {
        const result = await getCurrentTeam();

        set({ 
          team: result, 
          hasTeam: true, 
          error: null, 
          isLoading: false 
        });
      } catch (e) {
        set({
          team: null,
          hasTeam: false,
          error: null,
          isLoading: false
        });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unknown error',
        isLoading: false
      });
    }
  },

  clearTeam: () => {
    set({ team: null, hasTeam: false });
  }
}));