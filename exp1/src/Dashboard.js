import React from "react";
import Login from "./Login";

function Dashboard({ isAuthenticated }) {
  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div>
      <h1>Welcome to Dashboard 🎉</h1>
      <p>You are successfully authenticated!</p>
    </div>
  );
}

export default Dashboard;