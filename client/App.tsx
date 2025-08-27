import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import RecuperarPassword from "./pages/RecuperarPassword";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import History from "./pages/History";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

// Component to handle hash-based scrolling on page load
function ScrollToSection() {
  useEffect(() => {
    // Handle hash-based navigation when the page loads
    const handleHashNavigation = () => {
      const hash = window.location.hash.substring(1); // Remove the #
      if (hash) {
        // Wait for the page to render before scrolling
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'start' 
            });
          }
        }, 300);
      }
    };

    // Run on initial load
    handleHashNavigation();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashNavigation);
    
    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
          <ScrollToSection />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/login" element={<Login />} />
            <Route path="/recuperar-password" element={<RecuperarPassword />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/perfil" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/pedidos" element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/historial" element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/configuracion" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />
            {/* Redirect old routes to home with appropriate hash */}
            <Route path="/como-funciona" element={
              <div style={{
                display: 'none'
              }}>
                {(() => {
                  window.location.replace('/#como-funciona');
                  return null;
                })()}
              </div>
            } />
            <Route path="/sobre-nosotros" element={
              <div style={{
                display: 'none'
              }}>
                {(() => {
                  window.location.replace('/#sobre-nosotros');
                  return null;
                })()}
              </div>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
