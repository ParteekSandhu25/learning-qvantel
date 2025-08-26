import React, { useState } from "react";

const UniversityValidationForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    address: "",
    gender: "",
  });
  const [error, setError] = useState({});

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const validErrors = validate();

    if (Object.keys(validErrors).length > 0) {
      setError(validErrors);
    } else {
      setError({});
      console.log(formData);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        age: "",
        address: "",
        gender: "",
      });
      alert(
        `${formData.firstName} ${formData.lastName}, Your response has been recorded`
      );
    }
  };

  const validate = () => {
    const errorMessage = {};
    if (!formData.firstName.trim()) {
      errorMessage.firstName = "First name is not provided";
    }
    if (!formData.lastName.trim()) {
      errorMessage.lastName = "last name is not provided";
    }
    if (!formData.email.trim()) {
      errorMessage.eamil = "eamil is not provided";
    }
    if (!formData.age.trim()) {
      errorMessage.age = "age is not provided";
    }
    if (!formData.address.trim()) {
      errorMessage.address = "address is not provided";
    }
    if (!formData.gender.trim()) {
      errorMessage.gender = "gender is not provided";
    }

    return errorMessage;
  };

  return (
    <form onSubmit={submitHandler}>
      <br />
      <br />
      <br />
      <br />
      <hr />
      <h1>University Registeration Form </h1>
      <legend>
        <label>First Name: </label>
        <input
          type="text"
          name="firstName"
          placeholder="Enter you first name"
          value={formData.firstName}
          onChange={changeHandler}
        />
        {error.firstName && <p style={{ color: "red" }}>{error.firstName}</p>}
      </legend>
      <legend>
        <label>Last Name: </label>
        <input
          type="text"
          name="lastName"
          placeholder="Enter you last name"
          value={formData.lastName}
          onChange={changeHandler}
        />
        {error.lastName && <p style={{ color: "red" }}>{error.lastName}</p>}
      </legend>
      <legend>
        <label>Email: </label>
        <input
          type="text"
          name="eamil"
          placeholder="Enter you age"
          value={formData.eamil}
          onChange={changeHandler}
        />
        {error.eamil && <p style={{ color: "red" }}>{error.eamil}</p>}
      </legend>
      <legend>
        <label>Age: </label>
        <input
          type="text"
          name="age"
          placeholder="Enter you age"
          value={formData.age}
          onChange={changeHandler}
        />
        {error.age && <p style={{ color: "red" }}>{error.age}</p>}
      </legend>
      <legend>
        <label>Address: </label>
        <input
          type="text"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={changeHandler}
        />
        {error.address && <p style={{ color: "red" }}>{error.address}</p>}
      </legend>
      <legend>
        <label>Gender: </label>
        <input
          type="text"
          name="gender"
          placeholder="Type Male/ Female"
          value={formData.gender}
          onChange={changeHandler}
        />
        {error.gender && <p style={{ color: "red" }}>{error.gender}</p>}
      </legend>
      <button type="submit">Submit</button>
      <hr />
    </form>
  );
};

export default UniversityValidationForm;
