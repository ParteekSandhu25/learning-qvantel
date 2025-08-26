import React from "react";

const NotFound = () => {
  const containerStyle = {
    width: "100vw",
    height: "100vh",
    margin: 0,
    padding: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  };

  const boxStyle = {
    textAlign: "center",
    padding: "40px 60px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    maxWidth: "90vw",
  };

  const headingStyle = {
    fontSize: "64px",
    color: "#dc3545",
    marginBottom: "16px",
  };

  const textStyle = {
    fontSize: "20px",
    color: "#6c757d",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h1 style={headingStyle}>404</h1>
        <p style={textStyle}>Oops! Page not found.</p>
      </div>
    </div>
  );
};

export default NotFound;
