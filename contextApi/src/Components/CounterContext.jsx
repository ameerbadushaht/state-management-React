import React, { createContext, useState, useContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CounterContext = createContext(); // Create a Context

export function CounterProvider({ children }) {
  const [counter, setCounter] = useState(0);

  // Functions to modify the counter state
  const increment = () => setCounter(counter + 1);
  const decrement = () => setCounter(counter - 1);
  const reset = () => setCounter(0);
  

  // Provide state and actions to the rest of the app
  return (
    <CounterContext.Provider value={{ counter, increment, decrement, reset }}>
      {children}
    </CounterContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCounter() {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error("useCounter must be used within a CounterProvider");
  }
  return context;
}
