import { Switch, Route, Router } from "wouter";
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
import Dashboard from "@/pages/dashboard";
import NewAppointment from "@/pages/appointments/new";
import NotFound from "@/pages/not-found";
import DashboardDev from "@/pages/dashboard-dev";

function AppRouter() {
  return (
    <Router>
      <Switch>
        <Route path="/" component={() => (
          <Welcome />
        )} />
        <Route path="/home" component={() => (
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        )} />
        <Route path="/login" component={() => (
          <>
            <Navbar />
            <AuthPage />
            <Footer />
          </>
        )} />
        <Route path="/signup" component={() => (
          <>
            <Navbar />
            <AuthPage />
            <Footer />
          </>
        )} />
        <Route path="/onboarding" component={() => (
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        )} />
        <Route path="/dashboard" component={() => (
          <ProtectedRoute>
            <Navbar />
            <Dashboard />
            <Footer />
          </ProtectedRoute>
        )} />
        <Route path="/appointments/new" component={() => (
          <ProtectedRoute>
            <Navbar />
            <NewAppointment />
            <Footer />
          </ProtectedRoute>
        )} />
        <Route path="/dashboard-dev" component={() => (
          <>
            <DashboardDev />
          </>
        )} />
        <Route component={() => (
          <>
            <Navbar />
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
