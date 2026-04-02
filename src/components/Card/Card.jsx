import React from "react";
// NYOBA CHILDREN
const Card = ({ children }) => {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "16px",
        borderRadius: "8px",
      }}
    >
      <h2>CHILDREN</h2>
      {children}
    </div>
  );
};

export default Card;
