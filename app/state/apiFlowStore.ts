"use client";

import { create } from "zustand";
import { ApiFlowState, ApiFlowEvent } from "../types/apiFlow";
import { stateGraph } from "../engine/stateGraph";

interface ApiFlowStore {
  state: ApiFlowState;
  dispatch: (event: ApiFlowEvent) => void;
}

export const useApiFlowStore = create<ApiFlowStore>((set, get) => ({
  state: "idle",
  dispatch: (event) => {
    const currentState = get().state;
    const nextState = stateGraph[currentState][event];

    if (!nextState) {
      console.warn(`Invalid transition: ${currentState} → ${event}`);
      return;
    }

    set({ state: nextState });
  },
}));
