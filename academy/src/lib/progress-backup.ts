import type { GuestProgress } from "./progress-model.ts";

// Allow room for older indented exports and guest work beyond the 5 MiB RPC limit.
export const maxBackupBytes = 16 * 1024 * 1024;

export function progressBackup(progress: GuestProgress) {
  return new Blob([JSON.stringify(progress)], { type: "application/json" });
}

export async function readBackup(file: Blob): Promise<unknown> {
  if (file.size > maxBackupBytes) throw new Error("Choose a backup of 16 MiB or less.");
  return JSON.parse(await file.text());
}
