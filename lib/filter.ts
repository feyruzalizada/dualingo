import type { FilterResult } from "./types";

const blocked = ["spam", "hate", "abuse", "offensive", "inappropriate", "scam"];

export function filterContent(text: string): FilterResult {
  const lower = text.toLowerCase();
  const found = blocked.find((w) => lower.includes(w));

  if (found) {
    return {
      passed: false,
      reason: "Message contains inappropriate content",
      cleaned: text.replace(new RegExp(found, "gi"), "***"),
    };
  }

  return { passed: true, cleaned: text };
}

export const blockedCount = blocked.length;
