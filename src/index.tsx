import { render } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";

import { AccessibilityProvider } from "./context/AccessibilityContext";
import { LanguageProvider } from "./context/LanguageContext";
import { HomePage } from "./pages/home";
import { NotFoundPage } from "./pages/_404";
import { ROUTES } from "./lib/routes";
import "./style.css";
import SituationsSearchPage from "./pages/situations-search";
import RightsPage from "./pages/rights";
import ResourcesPage from "./pages/resources";
import AboutPage from "./pages/about";
import { SituationDetailPage } from "./pages/situation-detail";
import { SWDebugGate } from "./components/SWDebugPanel";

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
          <Route default component={NotFoundPage} />
          </Router>
          {import.meta.env.DEV && <SWDebugGate />}
        </AccessibilityProvider>
      </LanguageProvider>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app"));
