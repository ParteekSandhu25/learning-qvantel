import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const stickyTopDivStyle = {
    position: "sticky",
    top: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: "8px 16px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    zIndex: 1000,
  };

  const linkContainerStyle = {
    display: "flex",
    gap: "16px", // This adds space between links
    alignItems: "center",
  };

  return (
    <div style={stickyTopDivStyle}>
      <div style={linkContainerStyle}>
        <Link to="/">Home</Link>
        <Link to="/titles">Titles</Link>
        <Link to="/controlled-component">Controlled Components</Link>
        <Link to="/uncontrolled-component">UnControlled Components</Link>
        <Link to="/form-validation">Form Validation</Link>
        <Link to="/posts">Posts</Link>
      </div>
    </div>
  );
};

export default Navbar;
