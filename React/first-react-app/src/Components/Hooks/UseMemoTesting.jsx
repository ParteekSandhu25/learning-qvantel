import React, { useState, useMemo } from "react";

export const UseMemoTesting = () => {
  // useState hooks need to be imported and used properly
  const [counter, setCounter] = useState(0);
  const [otherCounter, setOtherCounter] = useState(0);

  // useMemo hook
  const someExpensiveCalculation = useMemo(() => {
    console.log("Calculating something very expensive!!");
    return counter * 20;
  }, [counter]);

  return (
    <>
      <h1>Expensive Calculation: {someExpensiveCalculation}</h1>
      <h2>Counter: {counter}</h2>
      <h2>Other Counter: {otherCounter}</h2>
      <button onClick={() => setCounter((prev) => prev + 1)}>
        Increment Counter
      </button>
      {/* onClick should be camelCase */}
      <button onClick={() => setOtherCounter((prev) => prev + 1)}>
        Increment Other Counter
      </button>
    </>
  );
};
