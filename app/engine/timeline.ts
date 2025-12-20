import { ApiFlowEvent } from "../types/apiFlow";

export const requestTimeline: ApiFlowEvent[] = [
  "SEND_REQUEST",
  "AUTH_SUCCESS",
  "DB_SUCCESS",
];
