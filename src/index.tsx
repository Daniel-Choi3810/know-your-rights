import { render } from "preact";
import { LocationProvider, Route, Router, useLocation } from "preact-iso";
import { useEffect } from "preact/hooks";

import { Analytics } from "@vercel/analytics/react";
import { RightsCardFAB } from "./components/RightsCardFAB";
import { RightsCardModal } from "./components/RightsCardModal";
import { SWDebugGate } from "./components/SWDebugPanel";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { trackEvent } from "./lib/analytics";
import { useRightsCard } from "./lib/hooks/useRightsCard";
import { ROUTES } from "./lib/routes";
import { getRouteSeo } from "./lib/seo";
import { NotFoundPage } from "./pages/_404";
import AboutPage from "./pages/about";
import { HomePage } from "./pages/home";
import QrPage from "./pages/qr";
import ResourcesPage from "./pages/resources";
import RightsPage from "./pages/rights";
import { SituationDetailPage } from "./pages/situation-detail";
import SituationsSearchPage from "./pages/situations-search";
import "./style.css";

function applyRouteSeo(pathname: string): void {
  const seo = getRouteSeo(pathname);
  document.title = seo.title;

  const description = document.querySelector('meta[name="description"]');
  if (description instanceof HTMLMetaElement) {
    description.content = seo.description;
  }
}

function RouteSeo() {
  const { path } = useLocation();

  useEffect(() => {
    applyRouteSeo(path);
  }, [path]);

  return null;
}

function AppContent() {
  const { lang } = useLanguage();
  const { isOpen, open, close, fabRef, modalRef, closeBtnRef } =
    useRightsCard();

  const handleOpenRightsCard = () => {
    open();
    trackEvent("rights_card_opened", { lang });
  };

  return (
    <>
      <RouteSeo />
      <Router>
        <Route path={ROUTES.home} component={HomePage} />
        <Route path={ROUTES.situations} component={SituationsSearchPage} />
        <Route path="/situations/:id" component={SituationDetailPage} />
        <Route path={ROUTES.rights} component={RightsPage} />
        <Route path={ROUTES.resources} component={ResourcesPage} />
        <Route path={ROUTES.about} component={AboutPage} />
        <Route path="/qr" component={QrPage} />
        <Route default component={NotFoundPage} />
      </Router>
      <RightsCardFAB onClick={handleOpenRightsCard} fabRef={fabRef} />
      <RightsCardModal
        isOpen={isOpen}
        onClose={close}
        modalRef={modalRef}
        closeBtnRef={closeBtnRef}
      />
      {import.meta.env.DEV && <SWDebugGate />}
    </>
  );
}

export function App() {
  return (
    <LocationProvider>
      <LanguageProvider>
        <AccessibilityProvider>
          <AppContent />
          <Analytics />
        </AccessibilityProvider>
      </LanguageProvider>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app")!);
