import { create } from 'zustand';
import type { Profile, Yedam, FollowState, InfoField, ProfileSection } from '../types';
import { MOCK_PROFILES } from '../data/mockData';

interface AppState {
  currentUserId: string;
  profiles: Profile[];
  followStates: Record<string, FollowState>; // targetUserId -> state
  joined: boolean;

  setJoined: (v: boolean) => void;
  getProfile: (userId: string) => Profile | undefined;
  toggleHeart: (userId: string, sectionId: string) => void;
  toggleFollow: (targetUserId: string) => void;
  addYedam: (userId: string, yedam: Yedam) => void;
  deleteYedam: (userId: string, yedamId: string) => void;
  saveProfile: (userId: string, fields: InfoField[], sections: ProfileSection[]) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentUserId: 'user-2', // logged-in user (not the profile owner)
  profiles: MOCK_PROFILES,
  followStates: {
    'user-1': 'mutual',
    'user-3': 'following',
    'user-4': 'none',
  },
  joined: false,

  setJoined: (v) => set({ joined: v }),

  getProfile: (userId) => get().profiles.find((p) => p.userId === userId),

  toggleHeart: (userId, sectionId) => {
    set((state) => ({
      profiles: state.profiles.map((p) => {
        if (p.userId !== userId) return p;
        return {
          ...p,
          sections: p.sections.map((s) => {
            if (s.id !== sectionId) return s;
            const wasHearted = s.heartedByMe;
            return {
              ...s,
              heartedByMe: !wasHearted,
              hearts: wasHearted ? s.hearts - 1 : s.hearts + 1,
            };
          }),
        };
      }),
    }));
  },

  toggleFollow: (targetUserId) => {
    set((state) => {
      const current = state.followStates[targetUserId] ?? 'none';
      let next: FollowState;
      if (current === 'none') next = 'following';
      else if (current === 'following') next = 'none';
      else if (current === 'mutual') next = 'following'; // unfollow doesn't remove their follow
      else next = 'none';
      return { followStates: { ...state.followStates, [targetUserId]: next } };
    });
  },

  addYedam: (userId, yedam) => {
    set((state) => ({
      profiles: state.profiles.map((p) => {
        if (p.userId !== userId) return p;
        return { ...p, yedam: [...p.yedam, yedam] };
      }),
    }));
  },

  deleteYedam: (userId, yedamId) => {
    set((state) => ({
      profiles: state.profiles.map((p) => {
        if (p.userId !== userId) return p;
        return { ...p, yedam: p.yedam.filter((y) => y.id !== yedamId) };
      }),
    }));
  },

  saveProfile: (userId, fields, sections) => {
    set((state) => ({
      profiles: state.profiles.map((p) => {
        if (p.userId !== userId) return p;
        return { ...p, infoFields: fields, sections };
      }),
    }));
  },
}));
