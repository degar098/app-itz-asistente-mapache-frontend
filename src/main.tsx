import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"
import {BrowserRouter as Router } from 'react-router';
import AppRoutes from "./AppRoutes";
import Auth0ProviderWithNavigate from "./auth/Auth0ProviderWithNavigate";
import SesionProvider from "./auth/SesionProvider";
import IdiomaProvider from "./i18n/IdiomaProvider";
import { ThemeProvider } from "./components/theme-provider";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./queryClient";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IdiomaProvider>
      <ThemeProvider>
        <Router>
          <QueryClientProvider client={queryClient}>
            <Auth0ProviderWithNavigate>
              <SesionProvider>
                <AppRoutes/>
              </SesionProvider>
            </Auth0ProviderWithNavigate>
          </QueryClientProvider>
        </Router>
      </ThemeProvider>
    </IdiomaProvider>
  </StrictMode>
)
