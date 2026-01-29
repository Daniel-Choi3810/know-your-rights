import { useState, useEffect, useCallback } from "preact/hooks";
import { useT } from "../i18n";

interface OfflineStatus {
  /** True when the SW is activated, precache is done, AND the SW controls this page */
  offlineReady: boolean;
  /** True when navigator.onLine is false */
  isOffline: boolean;
  /**
   * True when the SW is activated but NOT controlling this page.
   * This happens on the very first visit (especially iOS Safari)
   * where clientsClaim() doesn't reliably take effect.
   * A page reload fixes it — the SW controls the reloaded page.
   */
  needsReload: boolean;
  /** Badge text for the header */
  badgeText: string;
  /** Call to reload the page so the SW can take control */
  reload: () => void;
}

/**
 * Tracks PWA offline readiness and network status.
 *
 * The key distinction from just checking `navigator.serviceWorker.ready` is that
 * this hook also verifies the SW is **controlling** the current page. Without
 * control, the SW cannot intercept navigation requests on refresh, meaning
 * offline refresh will fail (the browser shows its own "Cannot Open Page" error).
 *
 * States:
 * - SW controlling + online:      "Offline ready"
 * - SW controlling + offline:     "Offline ready"
 * - SW active but not controlling: "Reload to finish"
 * - No SW + online:                "Offline loading"
 * - No SW + offline:               "Offline (limited)"
 */
export function useOfflineStatus(): OfflineStatus {
  const [offlineReady, setOfflineReady] = useState(false);
  const [needsReload, setNeedsReload] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );
  const t = useT();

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

  // Check if SW is active AND controlling this page
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    // If page is already controlled (returning visit), we're good immediately
    if (navigator.serviceWorker.controller) {
      setOfflineReady(true);
      return;
    }

    // Listen for controllerchange — fires when clientsClaim() succeeds
    const onControllerChange = () => {
      if (cancelled) return;
      setOfflineReady(true);
      setNeedsReload(false);
      if (timer) clearTimeout(timer);
    };
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      onControllerChange,
    );

    // Wait for the SW to activate (install + precache finished)
    navigator.serviceWorker.ready.then(() => {
      if (cancelled) return;

      // Re-check controller — clientsClaim() may have already worked
      if (navigator.serviceWorker.controller) {
        setOfflineReady(true);
        return;
      }

      // Give clientsClaim() a moment to propagate.
      // On most browsers this is near-instant; on iOS Safari it may never fire.
      timer = setTimeout(() => {
        if (cancelled) return;
        if (navigator.serviceWorker.controller) {
          setOfflineReady(true);
        } else {
          // SW is active + precache is done, but the page isn't controlled.
          // A reload will fix this — the reloaded page is controlled from the start.
          setNeedsReload(true);
        }
      }, 2500);
    });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        onControllerChange,
      );
    };
  }, []);

  const reload = useCallback(() => {
    window.location.reload();
  }, []);

  let badgeText: string;
  if (offlineReady) {
    badgeText = t("header.offline.ready");
  } else if (needsReload) {
    badgeText = t("header.offline.reload");
  } else if (isOffline) {
    badgeText = t("header.offline.limited");
  } else {
    badgeText = t("header.offline.loading");
  }

  return { offlineReady, isOffline, needsReload, badgeText, reload };
}
