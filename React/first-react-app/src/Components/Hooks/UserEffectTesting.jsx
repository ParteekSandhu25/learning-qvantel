import React, { useEffect, useState } from "react";

const UserEffectTesting = () => {
  const [counter, setCounter] = useState(0);
  const [counter2, setCounter2] = useState(0);
  useEffect(() => {
    console.log("Runs on every render....");
  });

  useEffect(() => {
    console.log("Runs of first render only....");
  }, []);

  useEffect(() => {
    console.log("Runs when counter gets updated...");
  }, [counter]);
  return (
    <>
      <div>
        {counter} <hr />
        <button onClick={() => setCounter(counter + 1)}>Incre</button>
        <button onClick={() => setCounter(counter - 1)}>Decre</button>
      </div>
      <div>
        {counter} <hr />
        <button onClick={() => setCounter2(counter2 + 1)}>
          Incre Counter2
        </button>
        <button onClick={() => setCounter2(counter2 - 1)}>
          Decre Counter2
        </button>
      </div>
    </>
  );
};

export default UserEffectTesting;
