import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import ScreenshotCapture from "/components/ScreenshotCapture";
import Watermark from "./components/Watermark";

import App from "./App";
import ElementInspector from "/components/ElementInspector";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <ElementInspector>
      <App />
    </ElementInspector>
    <Watermark />
    <ScreenshotCapture />
  </StrictMode>
);