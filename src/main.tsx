import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import "./styles.css";

const queryClient = new QueryClient();

// React 19 hoists Helmet tags without adopting the build-time copies.
// Hand these two tags over to React so navigation never leaves duplicates.
document
  .querySelectorAll('head link[rel="canonical"][data-rh="true"], head meta[property="og:url"][data-rh="true"]')
  .forEach((tag) => tag.remove());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
);
