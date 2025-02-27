// teamStore.ts
import { create } from 'zustand';
import { getTeam } from '@/api/get';

interface TeamState {
  team: any | null;
  hasTeam: boolean;
  isLoading: boolean;
  error: string | null;
  fetchTeam: (jwt: string) => Promise<void>;
  clearTeam: () => void;
}

export const useTeamStore = create<TeamState>((set) => ({
  team: null,
  hasTeam: false,
  isLoading: false,
  error: null,
  
  fetchTeam: async (jwt: string) => {
    set({ isLoading: true, error: null });
    try {
      const result = await getTeam(jwt);
      console.log(result)
      if (result.error) {
        console.log("ERROR")
        set({ 
          team: null, 
          hasTeam: false, 
          error: result.error, 
          isLoading: false 
        });
      } else {
        set({ 
          team: result, 
          hasTeam: true, 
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