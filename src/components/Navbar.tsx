import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
        <div className="logo">
          <Link to="/">
             <img src="/images/logo.png" alt="Logo San3a" style={{ cursor: "pointer" }} />
          </Link>
        </div>
        <div className="nav_links">
          <Link to="/connect">Espace artisan</Link>
          <Link to="/connectclient">Espace client</Link>
          <Link to="/about">À propos nous</Link>
        </div>
    </nav>
  );
};

export default Navbar;
