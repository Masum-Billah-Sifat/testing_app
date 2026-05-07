import { mockRequests } from "../data/mockRequests";
import type { ApiResponse } from "../types/api";

const SIMULATE_NETWORK_ERROR = false;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function success<T>(data: T, message = "OK"): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  };
}

function failure<T>(code: string, message: string): ApiResponse<T> {
  return {
    success: false,
    data: null,
    error: {
      code,
      message,
    },
  };
}

export const apiClient = {
  async get<T>(path: string): Promise<ApiResponse<T>> {
    await wait(700);

    if (SIMULATE_NETWORK_ERROR) {
      throw new Error("Network request failed. Please check your connection.");
    }

    if (path === "/tutor-requests") {
      return success(mockRequests as T, "Tutor requests fetched successfully.");
    }

    if (path.startsWith("/tutor-requests/")) {
      const id = path.split("/").pop();

      const request = mockRequests.find((item) => item.id === id);

      if (!request) {
        return failure<T>("NOT_FOUND", "Tutor request not found.");
      }

      return success(request as T, "Tutor request fetched successfully.");
    }

    return failure<T>(
      "UNKNOWN_ENDPOINT",
      `No mock API route found for ${path}`,
    );
  },
};
