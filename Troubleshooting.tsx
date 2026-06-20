import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Registra o Service Worker (PWA) apenas em producao
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  import("virtual:pwa-register").then(({ registerSW }) => {
    registerSW({
      onNeedRefresh() {
        if (confirm("Nova versao disponivel! Atualizar agora?")) {
          window.location.reload();
        }
      },
      onOfflineReady() {
        console.log("Engenheiro Virtual - pronto para uso offline!");
      },
    });
  });
}
