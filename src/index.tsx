import { render } from "preact";
import { LocationProvider, Route, Router } from "preact-iso";

import { Analytics } from "@vercel/analytics/react";
import { RightsCardFAB } from "./components/RightsCardFAB";
import { RightsCardModal } from "./components/RightsCardModal";
import { SWDebugGate } from "./components/SWDebugPanel";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { LanguageProvider } from "./context/LanguageContext";
import { useRightsCard } from "./lib/hooks/useRightsCard";
import { ROUTES } from "./lib/routes";
import { NotFoundPage } from "./pages/_404";
import AboutPage from "./pages/about";
import { HomePage } from "./pages/home";
import QrPage from "./pages/qr";
import ResourcesPage from "./pages/resources";
import RightsPage from "./pages/rights";
import { SituationDetailPage } from "./pages/situation-detail";
import SituationsSearchPage from "./pages/situations-search";
import "./style.css";

function AppContent() {
  const { isOpen, open, close, fabRef, modalRef, closeBtnRef } =
    useRightsCard();

  return (
    <>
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
      <RightsCardFAB onClick={open} fabRef={fabRef} />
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
