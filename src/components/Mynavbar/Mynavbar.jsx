import { useState } from "react";
import "./Mynavbar.css";

const Mynavbar = ({ search, setSearch }) => {
  return (
    // <div className="mynavbar">
    <ul>
      <li>
        <input
          type="text"
          name="search"
          id="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </li>
      <li>Profile</li>
      <li>Logout</li>
    </ul>
    // </div>
  );
};

export default Mynavbar;
