import React from "react";
import ReactDOM from "react-dom/client";

import {
  HashRouter,
  Routes,
  Route,
} from "react-router-dom";

import App from "./App";
import Tours from "./Pages/Tours";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/tours" element={<Tours />} />
    </Routes>
  </HashRouter>
);