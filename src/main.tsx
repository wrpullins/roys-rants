import { StrictMode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app.tsx";
import { ThemeProvider } from "./theme/useTheme.tsx";
import { BrowserRouter } from "react-router-dom";
import { getVisitorKey } from "./utils/visitorKey";

import "quill/dist/quill.snow.css";
import "primereact/resources/primereact.min.css";
import { getStoredTheme } from "./theme/storedTheme.ts";
import { DialogProvider } from "./shared/dialog/DialogProvider";
import "./api/authInterceptor";

const queryClient = new QueryClient();
getVisitorKey();

const theme = getStoredTheme()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider initialTheme={theme}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <DialogProvider>
            <App />
          </DialogProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
);

