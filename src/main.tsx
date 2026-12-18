import "./hashScroll";
import React from "react";
import ReactDOM from "react-dom/client";
import { HomePage } from "./pages/HomePage";
import { AgentsPage } from "./pages/AgentsPage";
import { AgentDetailPage } from "./pages/AgentDetailPage";
import { TechnologyPage } from "./pages/TechnologyPage";
import { IndustriesPage } from "./pages/IndustriesPage";
import "./index.css";

document.documentElement.classList.add("js");

const page = document.body.dataset.page ?? "home";
const agent = document.body.dataset.agent ?? "";

function Root() {
  if (page === "agents") return <AgentsPage />;
  if (page === "agent") return <AgentDetailPage slug={agent} />;
  if (page === "technology") return <TechnologyPage />;
  if (page === "industries") return <IndustriesPage />;
  return <HomePage />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
