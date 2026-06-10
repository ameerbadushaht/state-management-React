import React from "react";
import { CounterProvider } from "./Components/CounterContext.jsx";
import CounterDisplay from "./Components/CounterDisplay.jsx";
import CounterControls from "./Components/CounterControls.jsx";

export default function App() {
  return (
    <CounterProvider>
      <div style={{ textAlign: "center", padding: "50px" }}>
        <CounterDisplay />
        <CounterControls />
      </div>
    </CounterProvider>
  );
}
