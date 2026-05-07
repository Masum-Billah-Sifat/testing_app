// import { mockRequests } from "../data/mockRequests";
// import type { TutorRequest } from "../types/tutor";

// function wait(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// export async function getTutorRequests(): Promise<TutorRequest[]> {
//   await wait(800);

//   return mockRequests;
// }

// export async function getTutorRequestById(
//   id: string,
// ): Promise<TutorRequest | null> {
//   await wait(500);

//   const request = mockRequests.find((item) => item.id === id);

//   return request ?? null;
// }

import type { TutorRequest } from "../types/tutor";
import { apiClient } from "./apiClient";

export async function getTutorRequests(): Promise<TutorRequest[]> {
  const response = await apiClient.get<TutorRequest[]>("/tutor-requests");

  if (!response.success) {
    throw new Error(response.error.message);
  }

  return response.data;
}

export async function getTutorRequestById(
  id: string,
): Promise<TutorRequest | null> {
  const response = await apiClient.get<TutorRequest>(`/tutor-requests/${id}`);

  if (!response.success) {
    if (response.error.code === "NOT_FOUND") {
      return null;
    }

    throw new Error(response.error.message);
  }

  return response.data;
}
