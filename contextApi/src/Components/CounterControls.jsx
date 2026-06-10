import React from "react";
import { useCounter } from "./CounterContext.jsx";

export default function CounterControls() {
  const { increment, decrement, reset } = useCounter(); // Access functions from context

  return (
    <div>



      <button
        onClick={increment}
        style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}
      >
        Increment
      </button>
      <button
        onClick={decrement}
        style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}
      >
        Decrement
      </button>
      <button
        onClick={reset}
        style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}
      >
        Reset
      </button>
    </div>
  );
}
