import React, { useContext } from "react";
import { FibonacciContext } from "./FibonacciContext";

const FibonacciDisplay = () => {
  const fibonacci = useContext(FibonacciContext);

  return (
    <div>
      <h2>Fibonacci Series (First 10 Numbers):</h2>
      <p>{fibonacci.join(", ")}</p>
    </div>
  );
};

export default FibonacciDisplay;
