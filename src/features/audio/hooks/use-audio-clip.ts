import { useAtomValue } from "jotai";
import { audioClipAtom } from "../state";
import type { AudioClip } from "../types";

/**
 * Hook to get current audio clip information
 * @param audioClipId Optional ID to get a specific audio clip
 * @returns The audio clip object or null if not found
 */
export function useAudioClip(audioClipId?: string): AudioClip | null {
  const audioClip = useAtomValue(audioClipAtom);
  
  // If a specific ID is provided, check if it matches the current clip
  if (audioClipId && audioClip && audioClip.id !== audioClipId) {
    return null;
  }
  
  return audioClip;
}
