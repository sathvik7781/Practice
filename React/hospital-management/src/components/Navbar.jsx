import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");
  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white px-3 py-2 mb-4 sticky-top border border-secondary-subtle rounded-3 shadow-lg">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div className="d-flex justify-content-between align-items-center w-100">
          <Link className="navbar-brand fw-bold fs-4 text-truncate" to="/">
            Hospital Management
          </Link>

          <button
            className="navbar-toggler ms-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse mt-2 mt-md-0" id="navbarNav">
          {user ? (
            <ul className="navbar-nav text-start ms-auto gap-md-4">
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="#"
                  onClick={(e) => {
                    e.preventDefault();
                    localStorage.removeItem("user");
                    navigate("/login");
                  }}
                >
                  Logout
                </Link>
              </li>
            </ul>
          ) : (
            <ul className="navbar-nav text-start ms-auto gap-md-4">
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/register">
                  Register
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
