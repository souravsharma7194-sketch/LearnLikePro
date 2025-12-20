"use client";

import { useEffect, useRef } from "react";
import { useApiFlowStore } from "../../state/apiFlowStore";
import { requestTimeline } from "../../engine/timeline";

export default function SceneController() {
  const { autoRun, dispatch } = useApiFlowStore();
  const indexRef = useRef(0);

  useEffect(() => {
    if (!autoRun) return;

    indexRef.current = 0;

    const interval = setInterval(() => {
      const event = requestTimeline[indexRef.current];
      if (!event) {
        clearInterval(interval);
        return;
      }
      dispatch(event);
      indexRef.current++;
    }, 800);

    return () => clearInterval(interval);
  }, [autoRun, dispatch]);

  return null;
}
