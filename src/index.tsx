import { render } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";

import { AccessibilityProvider } from "./context/AccessibilityContext";
import { HomePage } from "./pages/home";
import { NotFoundPage } from "./pages/_404";
import { ScenariosIndexPage } from "./pages/scenarios-index";
import { ScenarioDetailPage } from "./pages/scenario-detail";
import { QuickRightsPage } from "./pages/quick-rights";
import { ResourcesPage } from "./pages/resources";
import { SettingsPage } from "./pages/settings";
import { ROUTES } from "./lib/routes";
import "./style.css";

export function App() {
  return (
    <LocationProvider>
      <AccessibilityProvider>
        <Router>
          <Route path={ROUTES.home} component={HomePage} />
          <Route path={ROUTES.scenarios} component={ScenariosIndexPage} />
          <Route path="/scenarios/:id" component={ScenarioDetailPage} />
          <Route path={ROUTES.quickRights} component={QuickRightsPage} />
          <Route path={ROUTES.resources} component={ResourcesPage} />
          <Route path={ROUTES.settings} component={SettingsPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </AccessibilityProvider>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app"));
