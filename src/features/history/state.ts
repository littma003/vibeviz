import { atom } from "jotai";
import type { Keyframe, SceneObject } from "@/features/scene/types";

export interface SceneState {
  objects: SceneObject[];
  keyframes: Keyframe[];
}

interface HistoryState {
  past: SceneState[];
  present: SceneState;
  future: SceneState[];
}

const initialSceneState: SceneState = {
  objects: [],
  keyframes: [],
};

export const historyAtom = atom<HistoryState>({
  past: [],
  present: initialSceneState,
  future: [],
});

// This is the atom that components should use to read the current scene state.
export const sceneStateAtom = atom(
  (get) => get(historyAtom).present,
  (_get, set, newPresent: SceneState) => {
    set(historyAtom, (prev) => ({
      past: [...prev.past, prev.present],
      present: newPresent,
      future: [],
    }));
  }
);

export const canUndoAtom = atom((get) => get(historyAtom).past.length > 0);
export const canRedoAtom = atom((get) => get(historyAtom).future.length > 0);

export const undoAtom = atom(null, (_get, set) => {
  set(historyAtom, (prev) => {
    if (prev.past.length === 0) return prev;
    const newPresent = prev.past[prev.past.length - 1];
    const newPast = prev.past.slice(0, prev.past.length - 1);
    return {
      past: newPast,
      present: newPresent,
      future: [prev.present, ...prev.future],
    };
  });
});

export const redoAtom = atom(null, (_get, set) => {
  set(historyAtom, (prev) => {
    if (prev.future.length === 0) return prev;
    const newPresent = prev.future[0];
    const newFuture = prev.future.slice(1);
    return {
      past: [...prev.past, prev.present],
      present: newPresent,
      future: newFuture,
    };
  });
});
