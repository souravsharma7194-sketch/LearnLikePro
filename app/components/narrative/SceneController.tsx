"use client";

import { useEffect, useRef } from "react";
import { useApiFlowStore } from "../../state/apiFlowStore";
import { requestTimeline, runTimeline } from "../../engine/timeline";

export default function SceneController() {
  const { state, autoRun, dispatch } = useApiFlowStore();
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!autoRun || state !== "idle") return;

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    const cleanup = runTimeline(
      requestTimeline,
      dispatch,
      abortRef.current.signal
    );

    return () => {
      abortRef.current?.abort();
      cleanup?.();
    };
  }, [autoRun, state, dispatch]);

  return null;
}
