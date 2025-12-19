// All possible states in the API request lifecycle
export type ApiFlowState =
  | "idle"
  | "request_sent"
  | "auth_check"
  | "db_query"
  | "response_success"
  | "response_error";

// User/system actions that cause transitions
export type ApiFlowEvent =
  | "SEND_REQUEST"
  | "AUTH_SUCCESS"
  | "AUTH_FAILURE"
  | "DB_SUCCESS"
  | "DB_FAILURE"
  | "RESET";
