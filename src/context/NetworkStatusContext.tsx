"use client";

import React, { useState, useEffect, useCallback, createContext, useContext } from "react";

export type ConnectionQuality = "good" | "unstable" | "offline";

export interface NetworkNotice {
  id: string;
  type: ConnectionQuality;
  title: string;
  message: string;
  autoDismissMs?: number;
}

interface NetworkStatusContextType {
  isOnline: boolean;
  isUnstable: boolean;
  quality: ConnectionQuality;
  notice: NetworkNotice | null;
  showUnstableToast: (message?: string, title?: string) => void;
  showOfflineToast: (message?: string) => void;
  showRestoredToast: (message?: string) => void;
  dismissNotice: () => void;
  reportSlowRequest: (serviceName?: string) => void;
  reportNetworkError: (serviceName?: string) => void;
}

const NetworkStatusContext = createContext<NetworkStatusContextType | null>(null);

export function NetworkStatusProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);
  const [isUnstable, setIsUnstable] = useState(false);
  const [quality, setQuality] = useState<ConnectionQuality>("good");
  const [notice, setNotice] = useState<NetworkNotice | null>(null);

  const dismissNotice = useCallback(() => {
    setNotice(null);
  }, []);

  const showUnstableToast = useCallback(
    (
      message = "AI practice responses might take longer than usual.",
      title = "Unstable Connection"
    ) => {
      setIsUnstable(true);
      setQuality("unstable");
      setNotice({
        id: `unstable-${Date.now()}`,
        type: "unstable",
        title,
        message,
        autoDismissMs: 6000,
      });
    },
    []
  );

  const showOfflineToast = useCallback(
    (
      message = "You're offline. AI speech parsing will resume once connected.",
      title = "Offline Mode"
    ) => {
      setIsOnline(false);
      setQuality("offline");
      setNotice({
        id: `offline-${Date.now()}`,
        type: "offline",
        title,
        message,
      });
    },
    []
  );

  const showRestoredToast = useCallback(
    (
      message = "Connection restored. AI practice is fully synced.",
      title = "Back Online"
    ) => {
      setIsOnline(true);
      setIsUnstable(false);
      setQuality("good");
      setNotice({
        id: `restored-${Date.now()}`,
        type: "good",
        title,
        message,
        autoDismissMs: 3500,
      });
    },
    []
  );

  const reportSlowRequest = useCallback(
    (serviceName = "AI Tutor") => {
      showUnstableToast(
        `High network latency detected. ${serviceName} is taking a moment to respond.`,
        "Slow Connection"
      );
    },
    [showUnstableToast]
  );

  const reportNetworkError = useCallback(
    (serviceName = "AI Service") => {
      if (!navigator.onLine) {
        showOfflineToast();
      } else {
        showUnstableToast(
          `Unable to reach ${serviceName}. Please check your connection and retry.`,
          "Connection Interrupted"
        );
      }
    },
    [showOfflineToast, showUnstableToast]
  );

  // Monitor browser online/offline events
  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      showRestoredToast();
    };

    const handleOffline = () => {
      showOfflineToast();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const nav = navigator as any;
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;

    const handleConnectionChange = () => {
      if (connection) {
        const effectiveType = connection.effectiveType;
        const rtt = connection.rtt;
        const isSlow = effectiveType === "slow-2g" || effectiveType === "2g" || (rtt && rtt > 1200);

        if (isSlow && navigator.onLine) {
          showUnstableToast(
            "Your network speed is low. Audio streaming and AI responses may experience delays.",
            "Weak Signal"
          );
        }
      }
    };

    if (connection) {
      connection.addEventListener("change", handleConnectionChange);
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      if (connection) {
        connection.removeEventListener("change", handleConnectionChange);
      }
    };
  }, [showOfflineToast, showRestoredToast, showUnstableToast]);

  // Handle auto-dismiss
  useEffect(() => {
    if (!notice?.autoDismissMs) return;

    const timer = setTimeout(() => {
      dismissNotice();
    }, notice.autoDismissMs);

    return () => clearTimeout(timer);
  }, [notice, dismissNotice]);

  const ctxValue = {
    isOnline,
    isUnstable,
    quality,
    notice,
    showUnstableToast,
    showOfflineToast,
    showRestoredToast,
    dismissNotice,
    reportSlowRequest,
    reportNetworkError,
  };

  return (
    <NetworkStatusContext.Provider value={ctxValue}>
      {children}
    </NetworkStatusContext.Provider>
  );
}

export function useNetworkStatus() {
  const context = useContext(NetworkStatusContext);
  if (!context) {
    return {
      isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
      isUnstable: false,
      quality: "good" as ConnectionQuality,
      notice: null,
      showUnstableToast: () => {},
      showOfflineToast: () => {},
      showRestoredToast: () => {},
      dismissNotice: () => {},
      reportSlowRequest: () => {},
      reportNetworkError: () => {},
    };
  }
  return context;
}
