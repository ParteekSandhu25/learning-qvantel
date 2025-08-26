import React, { useRef } from "react";

const UncontrolledComponent = () => {
  const nameValue = useRef();
  const submitHandler = (event) => {
    event.preventDefault();
    alert(`${nameValue.current.value} submitted the data successfully`);
  };
  return (
    <div>
      <br />
      <br />
      <br />
      <hr />
      <h1>Uncontrolled Components</h1>
      <form onSubmit={submitHandler}>
        <label>Name</label>
        <br />
        <input type="text" ref={nameValue} />
        <br />
        <button type="submit">Submit</button>
      </form>
      <hr />
    </div>
  );
};

export default UncontrolledComponent;
