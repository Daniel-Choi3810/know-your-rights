import { render } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";

import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/_404";
import { ScenariosIndex } from "./pages/ScenariosIndex";
import { ScenarioDetail } from "./pages/ScenarioDetail";
import { QuickRights } from "./pages/QuickRights";
import { Resources } from "./pages/Resources";
import { Settings } from "./pages/Settings";
import "./style.css";

export function App() {
  return (
    <LocationProvider>
      <Header />
      <main>
        <Router>
          <Route path="/" component={Home} />
          <Route path="/scenarios" component={ScenariosIndex} />
          <Route path="/scenarios/:id" component={ScenarioDetail} />
          <Route path="/quick-rights" component={QuickRights} />
          <Route path="/resources" component={Resources} />
          <Route path="/settings" component={Settings} />
          <Route default component={NotFound} />
        </Router>
      </main>
    </LocationProvider>
  );
}

render(<App />, document.getElementById("app"));
