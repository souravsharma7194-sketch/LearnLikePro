import { ApiFlowEvent } from "../types/apiFlow";

export type TimelineStep = {
  event: ApiFlowEvent;
  delay: number;
};

export const requestTimeline: TimelineStep[] = [
  { event: "SEND_REQUEST", delay: 0 },
  { event: "AUTH_SUCCESS", delay: 800 },
  { event: "DB_SUCCESS", delay: 800 },
];

export function runTimeline(
  steps: TimelineStep[],
  dispatch: (e: ApiFlowEvent) => void,
  signal: AbortSignal
) {
  let timeoutIds: number[] = [];

  const run = async () => {
    for (const step of steps) {
      if (signal.aborted) break;

      await new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          if (!signal.aborted) {
            dispatch(step.event);
          }
          resolve();
        }, step.delay);

        timeoutIds.push(id);
      });
    }
  };

  run();

  return () => {
    timeoutIds.forEach(clearTimeout);
  };
}
