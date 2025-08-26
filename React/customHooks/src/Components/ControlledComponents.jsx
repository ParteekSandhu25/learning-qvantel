import React, { useState } from "react";

const ControlledComponent = () => {
  const [name, setName] = useState("");

  const changeHandler = (event) => {
    setName(event.target.value);
  };

  const submitHandler = (event) => {
    event.preventDefault();
    alert("Data is submitted succesfully");
  };

  return (
    <div>
      <br />
      <br />
      <br />
      <hr />
      <h1>Controlled Components</h1>
      <form onSubmit={submitHandler}>
        <label>Name</label>
        <br />
        <input type="text" value={name} onChange={changeHandler} />
        <br />
        <button type="submit">Submit</button>
        <h1>{name}</h1>
      </form>
      <hr />
    </div>
  );
};

export default ControlledComponent;
