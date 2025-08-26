import React from "react";

const ChildComponent = ({ sendResult }) => {
  const checkArmstrong = (number) => {
    const digits = number.toString().split("");
    const sum = digits.reduce((acc, digit) => {
      return acc + Math.pow(parseInt(digit), 3);
    }, 0);

    if (sum === number) {
      sendResult(`${number} is an Armstrong number`);
    } else {
      sendResult(`${number} is NOT an Armstrong number`);
    }
  };

  return (
    <div>
      <button onClick={() => checkArmstrong(153)}>Check 153</button>
      <button onClick={() => checkArmstrong(123)}>Check 123</button>
    </div>
  );
};

export default ChildComponent;
