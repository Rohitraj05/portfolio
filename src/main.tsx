import * as React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "sonner";

import App from "./app";
import { ThemeProvider } from "./context/ThemeContext";

import "./index.css";

const rootEl = document.getElementById("root");

// Wrapper to dynamically set Toaster theme
const AppWrapper = () => {
  return (
    <ThemeProvider>
      <Toaster richColors closeButton />
      <App />
    </ThemeProvider>
  );
};

// Render react app
ReactDOM.createRoot(rootEl!).render(
  <React.StrictMode>
    <AppWrapper />
  </React.StrictMode>,
);
