import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "styled-components";

import { createDefaultTheme } from "/src/theme/default";

import App from "/src/components/app/app";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <ThemeProvider theme={createDefaultTheme()}>
      <App />
    </ThemeProvider>
  </StrictMode>
);
