import React from "react";
import withAuthentication from "./withAuthentication";
import Dashboard from "./Dashboard";

const ProtectedDashboard = withAuthentication(Dashboard);

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>HOC Authentication Example</h1>
      <ProtectedDashboard />
    </div>
  );
}

export default App;