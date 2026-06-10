import React from 'react';
import { useCounterStore } from '../store/useCounterStore';

function Counter() {
  // It's a best practice in Zustand to select only what you need, 
  // but for simplicity, we can also pick them individually.
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter: {count}</h1>
      <button onClick={increment} style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}>Increment</button>
      <button onClick={decrement} style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}>Decrement</button>
      <button onClick={reset} style={{ padding: "10px 20px", margin: "5px", fontSize: "1rem" }}>Reset</button>
    </div>
  );
}

export default Counter;
