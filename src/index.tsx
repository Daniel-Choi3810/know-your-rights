import { render } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";

import { BottomNav } from "./components/BottomNav";
import { HomePage } from "./pages/home";
import { NotFoundPage } from "./pages/_404";
import { ScenariosIndexPage } from "./pages/scenarios-index";
import { ScenarioDetailPage } from "./pages/scenario-detail";
import { QuickRightsPage } from "./pages/quick-rights";
import { ResourcesPage } from "./pages/resources";
import { SettingsPage } from "./pages/settings";
import "./style.css";

export function App() {
  return (
    <LocationProvider>
      <BottomNav activeTab="home" />
      <main>
        <Router>
          <Route path="/" component={HomePage} />
          <Route path="/scenarios" component={ScenariosIndexPage} />
          <Route path="/scenarios/:id" component={ScenarioDetailPage} />
          <Route path="/quick-rights" component={QuickRightsPage} />
          <Route path="/resources" component={ResourcesPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </main>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app"));
