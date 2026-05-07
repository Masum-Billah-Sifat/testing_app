import { mockRequests } from "../data/mockRequests";
import type { TutorRequest } from "../types/tutor";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTutorRequests(): Promise<TutorRequest[]> {
  await wait(800);

  return mockRequests;
}

export async function getTutorRequestById(
  id: string,
): Promise<TutorRequest | null> {
  await wait(500);

  const request = mockRequests.find((item) => item.id === id);

  return request ?? null;
}
