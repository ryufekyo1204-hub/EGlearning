import { create } from 'zustand';
import type { Profile } from '../types';

interface AppState {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  isLogModalOpen: boolean;
  openLogModal: () => void;
  closeLogModal: () => void;
  // Timer state (persists across page navigation)
  timerStartedAt: number | null; // Date.now() when started
  timerElapsed: number;          // accumulated seconds before current run
  isTimerRunning: boolean;
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  isLogModalOpen: false,
  openLogModal: () => set({ isLogModalOpen: true }),
  closeLogModal: () => set({ isLogModalOpen: false }),
  // Timer
  timerStartedAt: null,
  timerElapsed: 0,
  isTimerRunning: false,
  startTimer: () =>
    set({ timerStartedAt: Date.now(), isTimerRunning: true }),
  stopTimer: () => {
    const { timerStartedAt, timerElapsed } = get();
    if (timerStartedAt) {
      const additional = Math.floor((Date.now() - timerStartedAt) / 1000);
      set({
        timerElapsed: timerElapsed + additional,
        timerStartedAt: null,
        isTimerRunning: false,
      });
    }
  },
  resetTimer: () =>
    set({ timerStartedAt: null, timerElapsed: 0, isTimerRunning: false }),
}));
