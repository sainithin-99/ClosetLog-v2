import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./styles/globals.css";

import { ThemeProvider } from "./context/ThemeContext";

// import { registerSW } from "virtual:pwa-register";

// registerSW({
//   immediate: true,
// });

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);