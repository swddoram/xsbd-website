import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Products from "./pages/Products";
import CaseStudies from "./pages/CaseStudies";
import Insights from "./pages/Insights";
import Investor from "./pages/Investor";
import InsightDetail from "./pages/InsightDetail";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Test from "./pages/Test";
import Portfolio from "./pages/Portfolio";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/case-studies" component={CaseStudies} />
      <Route path="/insights" component={Insights} />
      <Route path="/insights/:id" component={InsightDetail} />
      <Route path="/investor" component={Investor} />
      <Route path="/test" component={Test} />
      <Route path="/admin-login" component={AdminLogin} />
      <Route path="/admin" component={Admin} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />

    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;