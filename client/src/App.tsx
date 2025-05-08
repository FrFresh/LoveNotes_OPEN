import { Switch, Route, Router, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/home";
import Welcome from "@/pages/Welcome";
import Onboarding from "@/pages/Onboarding";
import AuthPage from "@/pages/AuthPage";
import SignupNew from "@/pages/signup-new";
import Dashboard from "@/pages/dashboard-updated";
import DashboardSimple from "@/pages/dashboard-simple";
import DashboardRedesign from "@/pages/dashboard-redesign";
import NewAppointment from "@/pages/appointments/new";
import NotFound from "@/pages/not-found";
import DashboardDev from "@/pages/dashboard-dev";
import Features from "@/pages/features";
import HowItWorks from "@/pages/how-it-works";
import About from "@/pages/about";
import Testimonials from "@/pages/testimonials";
import StartDiscussion from "@/pages/start-discussion";

// This component is used to highlight active links in the navbar
const ActiveNavigation = () => {
  const [location] = useLocation();
  
  return (
    <Navbar activePath={location || "/"} />
  );
};

function AppRouter() {
  return (
    <Router>
      <Switch>
        {/* Main site pages */}
        <Route path="/" component={() => (
          <>
            <Welcome />
          </>
        )} />
        <Route path="/home" component={() => (
          <>
            <ActiveNavigation />
            <Home />
            <Footer />
          </>
        )} />

        {/* Informational pages */}
        <Route path="/features" component={() => (
          <>
            <ActiveNavigation />
            <Features />
            <Footer />
          </>
        )} />
        <Route path="/how-it-works" component={() => (
          <>
            <ActiveNavigation />
            <HowItWorks />
            <Footer />
          </>
        )} />
        <Route path="/about" component={() => (
          <>
            <ActiveNavigation />
            <About />
            <Footer />
          </>
        )} />
        <Route path="/testimonials" component={() => (
          <>
            <ActiveNavigation />
            <Testimonials />
            <Footer />
          </>
        )} />

        {/* Authentication pages */}
        <Route path="/login" component={() => (
          <>
            <ActiveNavigation />
            <AuthPage />
            <Footer />
          </>
        )} />
        <Route path="/signup" component={() => (
          <SignupNew />
        )} />
        <Route path="/onboarding" component={() => (
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        )} />

        {/* Protected dashboard routes */}
        <Route path="/dashboard" component={() => (
          <ProtectedRoute>
            <ActiveNavigation />
            <Dashboard />
            <Footer />
          </ProtectedRoute>
        )} />
        <Route path="/appointments/new" component={() => (
          <ProtectedRoute>
            <ActiveNavigation />
            <NewAppointment />
            <Footer />
          </ProtectedRoute>
        )} />

        {/* Development routes */}
        <Route path="/dashboard-dev" component={() => (
          <>
            <DashboardDev />
          </>
        )} />
        <Route path="/dashboard-simple" component={() => (
          <ProtectedRoute>
            <DashboardSimple />
          </ProtectedRoute>
        )} />
        <Route path="/dashboard-redesign" component={() => (
          <ProtectedRoute>
            <DashboardRedesign />
          </ProtectedRoute>
        )} />
        <Route path="/start-discussion" component={() => (
          <ProtectedRoute>
            <ActiveNavigation />
            <StartDiscussion />
            <Footer />
          </ProtectedRoute>
        )} />

        {/* 404 Not Found */}
        <Route component={() => (
          <>
            <ActiveNavigation />
            <NotFound />
            <Footer />
          </>
        )} />
      </Switch>
    </Router>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <AppRouter />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
