import React from "react";

const IsAvailable = ({ flag }) => {
  return <div>{flag ? <p>Avialable</p> : <p>Not Avialable</p>}</div>;
};

export default IsAvailable;
