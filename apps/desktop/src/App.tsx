import React from "react";
import { Routes, Route } from "react-router";
import { Sessions } from "./pages/Sessions";
import { DefaultLayout } from "./components/layout";
import SessionsProvider from "./contexts/sessions-context";
import "./styles/app.css";
import { Session } from "./pages/Session";
import ToastsProvider from "./contexts/toast-context";

function App() {
  return (
    <ToastsProvider>
      <SessionsProvider>
        <Routes>
          <Route path="/" element={<DefaultLayout />}>
            <Route path="/sessions">
              <Route index element={<Sessions />} />
              <Route path=":id" element={<Session />} />
            </Route>
            <Route path="/settings" element={<div>Settings</div>} />
            <Route path="*" element={<div>Not found</div>} />
          </Route>
        </Routes>
      </SessionsProvider>
    </ToastsProvider>
  );
}

export default App;
