import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import NotFound from "@/pages/NotFound";
import LocalLandingPage from "./components/LocalLandingPage";
import { localPages } from "./data/localPages";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/datenschutz" component={Datenschutz} />

      {/* Lokale SEO-Landingpages – nur für Suchmaschinen, nicht in der Hauptnavigation */}
      {localPages.map(pageData => (
        <Route
          key={pageData.canonicalPath}
          path={pageData.canonicalPath}
          component={() => <LocalLandingPage data={pageData} />}
        />
      ))}

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <Router />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
