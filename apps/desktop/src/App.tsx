import React from "react";
import { Routes, Route } from "react-router";
import { Sessions } from "./pages/Sessions";
import { DefaultLayout } from "./components/layout";

function App() {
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
