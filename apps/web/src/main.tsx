import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AuthProvider } from "./lib/auth";
import { CookieConsent } from "./components/CookieConsent";
import { initTheme } from "./lib/theme";
import "./index.css";

initTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <a href="#conteudo-principal" className="gb-skip-link">
          Ir para o conteúdo principal
        </a>
        <div id="conteudo-principal">
          <App />
        </div>
        <CookieConsent />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
