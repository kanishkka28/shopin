import React from "react";

import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">

      <div className="container">

        {/* LOGO */}

        <Link className="navbar-brand logo" to="/">
          VELOURA
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >

          <span className="navbar-toggler-icon"></span>

        </button>

        {/* NAVBAR MENU */}

        <div
          className="collapse navbar-collapse"
          id="navbarMenu"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/">
                 Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/about">
                 About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/sale">
                 Sale
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/Borrowhub">
                 Borrowhub
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/wishlist">
                 Wishlist
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/cart">
                 Cart
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/feedback">
                 Feedback
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/reviews">
                 Reviews
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/contact">
                 Contact
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link custom-link" to="/login">
                 Login
              </Link>
            </li>

            {/* PROFILE BUTTON */}

            <li className="nav-item ms-lg-3">

              <Link
                className="profile-btn"
                to="/profile"
              >
                My Profile
              </Link>

            </li>

          </ul>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;