import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

import { init, backButton } from "@telegram-apps/sdk-react";
import { isTMA } from "@telegram-apps/bridge";
import RootLayout from "./components/full-screen.tsx";
// Initialize the package.
if (await isTMA({ timeout: 50 })) {
  init();
  backButton.mount();
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <RootLayout>
        <App />
      </RootLayout>
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <div>
        Please open <a href="tg://resolve?domain=Ufone_rewards_bot">Telegram</a>
      </div>
    </React.StrictMode>
  );
}
