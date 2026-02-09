import { render } from "preact";
import { LocationProvider, Route, Router } from "preact-iso";

import { SWDebugGate } from "./components/SWDebugPanel";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { LanguageProvider } from "./context/LanguageContext";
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

export function App() {
  return (
    <LocationProvider>
      <LanguageProvider>
        <AccessibilityProvider>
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
          {import.meta.env.DEV && <SWDebugGate />}
        </AccessibilityProvider>
      </LanguageProvider>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app")!);
