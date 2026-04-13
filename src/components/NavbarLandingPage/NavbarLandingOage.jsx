import React from "react";
import logo from "../../../public/petik-logo.jpg";
import "./NavbarLandingPage.css";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const NavbarLandingOage = (search, setSearch) => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    const confir = confirm("Anda yakin ingin logout?");
    if (confir) {
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      return;
    }
  };
  return (
    <div>
      <div className="navbar-wrapper">
        <div className="logo-input">
          <div className="navbar-logo">
            <img src={logo} alt="logo" width={25} />
            <h3>PeTIK Niaga</h3>
          </div>
          <div className="search-wrapper">
            <FaSearch />
            <input
              type="text"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="cari sesuatu..."
            />
          </div>
        </div>
        <div className="wrapper-nav">
          <div className="li-wrapper">
            <ul>
              <li>Tentang Kami</li>
              <li>Kontak</li>
              <li>Produk</li>
            </ul>
          </div>
          <div className="btn-wrapper">
            <button onClick={handleLogOut}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarLandingOage;
