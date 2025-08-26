import React, { useCallback, useState } from "react";

const UseCallbackTesting = () => {
  const [count, setCount] = useState(1);
  const increment = useCallback(() => {
    console.log("HELLO from callback....");
    setCount(count + 1);
  }, [count]);

  const incrementWithoutCallback = () => {
    console.log("HELLO from non-callback....");
    setCount(count + 1);
  };

  return (
    <div>
      <br />
      <br />
      COUNT: {count} <br /> <br />
      <button onClick={increment}>Increase</button>
      <button onClick={incrementWithoutCallback}>
        Increase Without Callback
      </button>
    </div>
  );
};

export default UseCallbackTesting;
