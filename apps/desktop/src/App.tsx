import React from "react";
import { Routes, Route } from "react-router";
import { Sessions } from "./pages/Sessions";
import { DefaultLayout } from "./components/layout";

function App() {
  const [sessions, setSessions] = React.useState<any[]>([]);

  React.useEffect(() => {
    const loadSessions = async () => {
      const data = await window.services.getSessions();
      setSessions(data);
    };

    loadSessions();
  }, []);

  console.log(sessions);

  return (
    <>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index path="/sessions" element={<Sessions />} />
          <Route path="/settings" element={<div>Settings</div>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
