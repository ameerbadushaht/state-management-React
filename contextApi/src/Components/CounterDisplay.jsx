import React from "react";
import { useCounter } from "./CounterContext.jsx";

export default function CounterDisplay() {
  const { counter } = useCounter(); // Access counter state from context

  return (
    <div style={{ marginBottom: "20px", fontSize: "2rem", fontWeight: "bold" }}>
      Current Count: {counter}
    </div>
  );
}
