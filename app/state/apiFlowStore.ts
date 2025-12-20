"use client";

import { create } from "zustand";
import { ApiFlowState, ApiFlowEvent } from "../types/apiFlow";
import { stateGraph } from "../engine/stateGraph";

interface ApiFlowStore {
  state: ApiFlowState;
  autoRun: boolean;
  dispatch: (event: ApiFlowEvent) => void;
  setAutoRun: (value: boolean) => void;
}

export const useApiFlowStore = create<ApiFlowStore>((set, get) => ({
  state: "idle",
  autoRun: false,

  dispatch: (event) => {
    const currentState = get().state;
    const nextState = stateGraph[currentState][event];
    if (!nextState) return;
    set({ state: nextState });
  },

  setAutoRun: (value) => set({ autoRun: value }),
}));
