import { useEffect, useState } from "react";
import "./Mynavbar.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const Mynavbar = ({ search, setSearch }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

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
      <li>{username}</li>
      <li>Profile</li>
      <li>
        <button className="logout" onClick={handleLogOut}>
          Logout
        </button>
      </li>
    </ul>
    // </div>
  );
};

export default Mynavbar;
