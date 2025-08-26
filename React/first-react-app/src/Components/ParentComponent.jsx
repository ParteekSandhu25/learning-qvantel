import React, { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const [result, setResult] = useState("");

  const handleResultFromChild = (message) => {
    setResult(message);
  };

  return (
    <div>
      <h1>Armstrong Number Checker</h1>
      <ChildComponent sendResult={handleResultFromChild} />
      <p>{result}</p>
    </div>
  );
};

export default ParentComponent;
