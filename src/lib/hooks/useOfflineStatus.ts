import { useState, useEffect } from "preact/hooks";

interface OfflineStatus {
  /** True when the service worker has activated and content is precached */
  offlineReady: boolean;
  /** True when navigator.onLine is false */
  isOffline: boolean;
  /** Badge text for the header */
  badgeText: string;
}

/**
 * Tracks PWA offline readiness and network status.
 *
 * States:
 * - SW active + online:  "Offline ready"
 * - SW active + offline: "Offline ready"
 * - No SW + online:      "Downloading for offline..."
 * - No SW + offline:     "Offline (limited)"
 */
export function useOfflineStatus(): OfflineStatus {
  const [offlineReady, setOfflineReady] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );

  // Track navigator.onLine changes
  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // Check if service worker is active (content is precached)
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    // Check if there's already an active SW
    navigator.serviceWorker.ready.then(() => {
      setOfflineReady(true);
    });
  }, []);

  let badgeText: string;
  if (offlineReady) {
    badgeText = "Offline ready";
  } else if (isOffline) {
    badgeText = "Offline (limited)";
  } else {
    badgeText = "Downloading for offline\u2026";
  }

  return { offlineReady, isOffline, badgeText };
}
