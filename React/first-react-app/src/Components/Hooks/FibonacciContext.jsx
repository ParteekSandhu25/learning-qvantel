import React, { createContext } from "react";

// Create context
export const FibonacciContext = createContext();

// Provider component
export const FibonacciProvider = ({ children }) => {
  // Generate first 10 Fibonacci numbers
  const generateFibonacci = () => {
    let series = [0, 1];
    for (let i = 2; i < 10; i++) {
      series.push(series[i - 1] + series[i - 2]);
    }
    return series;
  };

  const value = generateFibonacci();

  return (
    <FibonacciContext.Provider value={value}>
      {children}
    </FibonacciContext.Provider>
  );
};
