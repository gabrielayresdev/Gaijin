import React from "react";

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

  return <p>{}</p>;
}

export default App;
