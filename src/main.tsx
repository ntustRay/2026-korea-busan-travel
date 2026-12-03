import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import { App } from "./App";
import "micro-cues/ui.css";
import "./styles.css";

const updateServiceWorker = registerSW({
  immediate: true,
  onNeedRefresh() {
    window.dispatchEvent(new Event("busan-update-available"));
  },
});

window.addEventListener("busan-apply-update", () => {
  void updateServiceWorker(true);
});

const root = document.getElementById("root");

if (!root) {
  throw new Error("找不到網站根節點");
}

createRoot(root).render(
  <StrictMode>
    <App now={new Date()} />
  </StrictMode>,
);
