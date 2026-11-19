import React from "react";
import { Routes, Route } from "react-router";
import { Sessions } from "./pages/Sessions";
import { DefaultLayout } from "./components/layout";
import SessionsProvider from "./contexts/sessions-context";
import "./styles/app.css";

function App() {
  return (
    <>
      <SessionsProvider>
        <Routes>
          <Route path="/" element={<DefaultLayout />}>
            <Route index path="/sessions" element={<Sessions />} />
            <Route path="/settings" element={<div>Settings</div>} />
          </Route>
        </Routes>
      </SessionsProvider>
    </>
  );
}

export default App;
