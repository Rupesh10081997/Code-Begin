import React from "react";
import { Link } from "react-router-dom";

const Navbar = (props) => {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}
    >
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src="https://dev.zokudo.com/zokudo-ui/static/img/autobots.png"
            width="120"
            alt="Logo"
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`navbar-toggler ${
            props.mode === "dark" ? "border-light" : "border-dark"
          }`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span
            className={`navbar-toggler-icon ${
              props.mode === "dark" ? "navbar-toggler-icon-dark" : ""
            }`}
          ></span>
        </button>

        {/* Navbar Content */}
        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/employee">
                Employee
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/About">
                About
              </Link>
            </li>
          </ul>

          {/* Dark / Light Mode Toggle */}
          <div className="theme-toggle d-flex align-items-center gap-2 mt-2 mt-lg-0">

            <span
              className={`theme-label ${
                props.mode === "light" ? "text-dark" : "text-white"
              }`}
            >
              ☀️ Light
            </span>

            <div className="form-check form-switch mb-0">
              <input
                className="form-check-input theme-switch"
                type="checkbox"
                role="switch"
                id="themeSwitch"
                checked={props.mode === "dark"}
                onChange={props.toggleMode}
              />
            </div>

            <span
              className={`theme-label ${
                props.mode === "light" ? "text-dark" : "text-white"
              }`}
            >
              🌙 Dark
            </span>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;