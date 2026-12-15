import { Routes, Route, Navigate } from "react-router";
import { Sessions } from "./pages/Sessions";
import { DefaultLayout } from "./components/layout";
import SessionsProvider from "./contexts/sessions-context";
import "./styles/app.css";
import { Session } from "./pages/Session";
import ToastsProvider from "./contexts/toast-context";
import { Settings } from "./pages/Settings";
import { LlmSettings } from "./pages/Settings/pages/llm";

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
            <Route path="/settings" element={<Settings />}>
              <Route index element={<Navigate to="llm" replace />} />
              <Route path="llm" element={<LlmSettings />} />
            </Route>
            <Route path="*" element={<div>Not found</div>} />
          </Route>
        </Routes>
      </SessionsProvider>
    </ToastsProvider>
  );
}

export default App;
