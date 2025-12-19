import { ApiFlowState, ApiFlowEvent } from "../types/apiFlow";

// State machine definition (pure logic)
export const stateGraph: Record<
  ApiFlowState,
  Partial<Record<ApiFlowEvent, ApiFlowState>>
> = {
  idle: {
    SEND_REQUEST: "request_sent",
  },

  request_sent: {
    AUTH_SUCCESS: "auth_check",
    AUTH_FAILURE: "response_error",
  },

  auth_check: {
    DB_SUCCESS: "db_query",
    DB_FAILURE: "response_error",
  },

  db_query: {
    DB_SUCCESS: "response_success",
    DB_FAILURE: "response_error",
  },

  response_success: {
    RESET: "idle",
  },

  response_error: {
    RESET: "idle",
  },
};
