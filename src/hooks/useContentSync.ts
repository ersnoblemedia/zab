"use client";

import { useEffect, useRef } from "react";

export function useContentSync(callback?: () => void) {
  const cbRef = useRef(callback);

  useEffect(() => {
    cbRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (typeof cbRef.current === "function") {
      cbRef.current();
    }
  }, []);

  return { isSyncing: false, lastSynced: new Date() };
}
