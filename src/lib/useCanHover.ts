"use client";

import { useSyncExternalStore } from "react";

const HOVER_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(HOVER_MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(HOVER_MEDIA_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function useCanHover(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
