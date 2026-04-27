import React, { useState, useEffect } from "react";

function TrafficLight() {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const interval = setInterval(() => {
      setLight((prev) => {
        if (prev === "red") return "green";
        if (prev === "green") return "yellow";
        return "red";
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <div style={{ ...styles.light, backgroundColor: light === "red" ? "red" : "#ccc" }}></div>
      <div style={{ ...styles.light, backgroundColor: light === "yellow" ? "yellow" : "#ccc" }}></div>
      <div style={{ ...styles.light, backgroundColor: light === "green" ? "green" : "#ccc" }}></div>
    </div>
  );
}

const styles = {
  container: {
    width: "100px",
    backgroundColor: "#333",
    padding: "20px",
    borderRadius: "10px",
    margin: "auto"
  },
  light: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    margin: "10px auto"
  }
};

export default TrafficLight;
