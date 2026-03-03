import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LoginPage from "./LoginPage";
import { CssBaseline } from "@mui/material";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CssBaseline />
    <LoginPage />
  </StrictMode>,
);
