import { render } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";

import { AccessibilityProvider } from "./context/AccessibilityContext";
import { HomePage } from "./pages/home";
import { NotFoundPage } from "./pages/_404";
import { ROUTES } from "./lib/routes";
import "./style.css";
import SituationsIndexPage from "./pages/situations-search";
import QuickRightsPage from "./pages/quick-rights";
import ResourcesPage from "./pages/resources";
import AboutPage from "./pages/about";
import { SituationDetailPage } from "./pages/situation-detail";

export function App() {
  return (
    <LocationProvider>
      <AccessibilityProvider>
        <Router>
          <Route path={ROUTES.home} component={HomePage} />
          <Route path={ROUTES.situations} component={SituationsIndexPage} />
          <Route path="/situations/:id" component={SituationDetailPage} />
          <Route path={ROUTES.quickRights} component={QuickRightsPage} />
          <Route path={ROUTES.resources} component={ResourcesPage} />
          <Route path={ROUTES.about} component={AboutPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </AccessibilityProvider>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app"));
