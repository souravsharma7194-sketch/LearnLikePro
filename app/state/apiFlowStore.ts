"use client";

import { create } from "zustand";
import { ApiFlowState, ApiFlowEvent } from "../types/apiFlow";
import { stateGraph } from "../engine/stateGraph";

interface ApiFlowStore {
  state: ApiFlowState;
  autoRun: boolean;
  dispatch: (event: ApiFlowEvent) => void;
  start: () => void;
  reset: () => void;
}

export const useApiFlowStore = create<ApiFlowStore>((set, get) => ({
  state: "idle",
  autoRun: false,

  dispatch: (event) => {
    const current = get().state;
    const next = stateGraph[current]?.[event];
    if (!next) return;
    set({ state: next });
  },

  start: () => set({ autoRun: true }),
  reset: () => set({ state: "idle", autoRun: false }),
}));
