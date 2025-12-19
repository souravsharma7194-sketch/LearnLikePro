import { ApiFlowState } from "../types/apiFlow";

export const narrativeMap: Record<ApiFlowState, string> = {
  idle: "The system is idle. No API request has been made yet.",

  request_sent:
    "The client sends an HTTP request to the API gateway.",

  auth_check:
    "The server validates authentication and authorization.",

  db_query:
    "The backend queries the database to fetch or store data.",

  response_success:
    "The server successfully returns a response to the client.",

  response_error:
    "An error occurred. The request could not be completed.",
};
