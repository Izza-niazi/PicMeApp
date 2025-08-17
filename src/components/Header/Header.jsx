import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./HeaderStyles.css";
import { Images } from "../../constants/Images";
import { removeAccessToken } from "../../utils/localStorage";
import axios from "axios";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await removeAccessToken();
    try {
      delete axios.defaults.headers.common.Authorization;
    } catch {}
    navigate("/login", { replace: true });
  };

  return (
    <header className="header">
      <div className="logo">
        <Images.PicMeLogoWhite />
      </div>

      <nav className="nav-links">
        {/* Home Link with conditional icon rendering */}
        <NavLink
          to="/searchphotographer"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          {({ isActive }) => (
            <>
              {isActive ? (
                <Images.HomeIcon className="active-icon" />
              ) : (
                <Images.HomeEmpty className="inactive-icon" />
              )}
              <span>Home</span>
            </>
          )}
        </NavLink>

        {/* Chats Link */}
        <NavLink
          to="/chats"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Images.ChatIcon />
          <span>Chats</span>
        </NavLink>

        {/* Profile Link */}
        <NavLink
          to="/profile"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Images.PersonIcon />
          <span>Profile</span>
        </NavLink>

        {/* Logout */}
        <div
          className="nav-item"
          onClick={handleLogout}
          style={{ cursor: "pointer" }}
        >
          <span>Logout</span>
        </div>
      </nav>
    </header>
  );
};

export default Header;
