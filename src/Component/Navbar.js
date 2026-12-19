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

        {/* Mobile Hamburger Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span
            className={`navbar-toggler-icon ${
              props.mode === "dark" ? "navbar-dark" : ""
            }`}
          ></span>
        </button>

        {/* Navbar Links */}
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

          {/* Dark Mode Switch */}
          <div className="form-check form-switch d-flex align-items-center gap-2">
            <label
              className={`form-check-label ${
                props.mode === "dark" ? "text-white" : "text-dark"
              }`}
              htmlFor="switchCheckDefault"
            >
              Dark Mode
            </label>

            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="switchCheckDefault"
              onChange={props.toggleMode}
              checked={props.mode === "dark"}
            />
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;