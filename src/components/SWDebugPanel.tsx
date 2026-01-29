import { useState, useEffect } from "preact/hooks";
import { useOfflineStatus } from "@/lib/hooks/useOfflineStatus";

interface SWDiagnostics {
  hasSupport: boolean;
  controllerUrl: string | null;
  swUrl: string | null;
  swState: string | null;
  registrationScope: string | null;
  cachedAssets: { url: string; found: boolean }[];
  cacheNames: string[];
}

const ASSETS_TO_CHECK = [
  "/index.html",
  "/manifest.webmanifest",
  "/content/en/situations.json",
  "/content/en/rights.json",
];

function useSWDiagnostics(): SWDiagnostics | null {
  const [diag, setDiag] = useState<SWDiagnostics | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      setDiag({
        hasSupport: false,
        controllerUrl: null,
        swUrl: null,
        swState: null,
        registrationScope: null,
        cachedAssets: [],
        cacheNames: [],
      });
      return;
    }

    async function collect() {
      const reg = await navigator.serviceWorker.getRegistration("/");
      const sw = reg?.active ?? reg?.waiting ?? reg?.installing;
      const isWorkboxPrecache = (name: string) =>
        name.startsWith("workbox-precache");

      let cacheNames: string[] = [];
      let cachedAssets: { url: string; found: boolean }[] = [];
      try {
        cacheNames = await caches.keys();
        cachedAssets = await Promise.all(
          ASSETS_TO_CHECK.map(async (url) => {
            const namesToCheck = cacheNames.filter(isWorkboxPrecache);

            for (const name of cacheNames) {
              const cache = await caches.open(name);
              const match =
                (await cache.match(url, { ignoreSearch: true })) ||
                (await cache.match(new URL(url, location.origin).toString(), {
                  ignoreSearch: true,
                }));
              if (match) return { url, found: true };
            }
            return { url, found: false };
          }),
        );
      } catch {
        // CacheStorage may not be available in some contexts
      }

      setDiag({
        hasSupport: true,
        controllerUrl: navigator.serviceWorker.controller?.scriptURL ?? null,
        swUrl: sw?.scriptURL ?? null,
        swState: sw?.state ?? null,
        registrationScope: reg?.scope ?? null,
        cachedAssets,
        cacheNames,
      });
    }

    collect();
  }, []);

  return diag;
}

/**
 * Diagnostic panel for service worker debugging.
 * Only renders when `?debug=1` is in the URL.
 *
 * Shows:
 * - SW controller presence (critical for offline navigation)
 * - Active SW script URL and state
 * - CacheStorage contents (which key assets are cached)
 * - offlineReady / needsReload flags from useOfflineStatus
 */
export function SWDebugPanel() {
  const diag = useSWDiagnostics();
  const status = useOfflineStatus();

  if (!diag) {
    return (
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          background: "#1a1a2e",
          color: "#e0e0e0",
          fontFamily: "monospace",
          fontSize: "11px",
          padding: "12px",
          borderTop: "2px solid #0ea5e9",
        }}
      >
        Loading SW diagnostics...
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "#1a1a2e",
        color: "#e0e0e0",
        fontFamily: "monospace",
        fontSize: "11px",
        padding: "12px",
        maxHeight: "45vh",
        overflowY: "auto",
        borderTop: "2px solid #0ea5e9",
      }}
    >
      <div
        style={{ fontWeight: "bold", marginBottom: "8px", color: "#0ea5e9" }}
      >
        SW Debug Panel
      </div>

      <div>SW Support: {diag.hasSupport ? "yes" : "NO"}</div>
      <div>
        Controller:{" "}
        {diag.controllerUrl ?? (
          <span style={{ color: "#f87171" }}>
            NONE — page is not controlled!
          </span>
        )}
      </div>
      <div>
        Active SW: {diag.swUrl ?? "none"} ({diag.swState ?? "n/a"})
      </div>
      <div>Scope: {diag.registrationScope ?? "none"}</div>

      <div
        style={{
          marginTop: "6px",
          borderTop: "1px solid #333",
          paddingTop: "6px",
        }}
      >
        offlineReady: {status.offlineReady ? "TRUE" : "false"}
      </div>
      <div>
        needsReload:{" "}
        {status.needsReload ? (
          <span style={{ color: "#fbbf24" }}>TRUE — reload needed</span>
        ) : (
          "false"
        )}
      </div>
      <div>isOffline: {status.isOffline ? "yes" : "no"}</div>
      <div>badgeText: {status.badgeText}</div>

      <div
        style={{
          marginTop: "6px",
          borderTop: "1px solid #333",
          paddingTop: "6px",
          fontWeight: "bold",
        }}
      >
        Caches ({diag.cacheNames.length}):
      </div>
      {diag.cacheNames.map((name) => (
        <div key={name} style={{ paddingLeft: "8px" }}>
          {name}
        </div>
      ))}

      <div
        style={{
          marginTop: "6px",
          borderTop: "1px solid #333",
          paddingTop: "6px",
          fontWeight: "bold",
        }}
      >
        Precache check:
      </div>
      {diag.cachedAssets.map(({ url, found }) => (
        <div
          key={url}
          style={{
            paddingLeft: "8px",
            color: found ? "#4ade80" : "#f87171",
          }}
        >
          {found ? "CACHED" : "MISSING"} {url}
        </div>
      ))}
    </div>
  );
}

/**
 * Gate component — renders SWDebugPanel only when ?debug=1 is in the URL.
 */
export function SWDebugGate() {
  const [show] = useState(
    () =>
      typeof window !== "undefined" &&
      window.location.search.includes("debug=1"),
  );

  if (!show) return null;
  return <SWDebugPanel />;
}
