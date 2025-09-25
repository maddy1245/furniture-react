import React from "react";
import { NavLink,Link } from "react-router";
import { FaShoppingCart } from "react-icons/fa";

const navbar = () => {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg"
        style={{
          backgroundColor: "#fff",
          padding: "20px 0",
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div
          className="container px-5"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <NavLink
            className="navbar-brand"
            to="/"
            style={{ color: "#054c73", fontWeight: "bold", fontSize: "25px" }}
          >
            Furniture
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarSupportedContent"
          >
            <ul
              className="navbar-nav mb-2 mb-lg-0 d-flex gap-4"
              style={{ alignItems: "center" }}
            >
              <li className="nav-item">
                <NavLink className="nav-link active" to="/about">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link active" to="/contact">
                  Contact Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link active">Categories</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link active">Shop</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link active">Gallery</NavLink>
              </li>
            </ul>
          </div>

          {/* Cart Icon with Badge */}
          <div
            style={{ position: "relative", marginLeft: "20px" }}
            className="collapse navbar-collapse justify-content-end"
            id="navbarSupportedContent"
          >
            <Link  to="/cartpage">
              <FaShoppingCart style={{ fontSize: "25px", color: "#333" }} />
            </Link>
            <span
              style={{
                position: "absolute",
                top: "-12px",
                right: "-10px",
                backgroundColor: "#ef4444",
                color: "white",
                fontSize: "12px",
                padding: "2px 6px",
                borderRadius: "50%",
                fontWeight: "bold",
              }}
            >
              2
            </span>
          </div>
        </div>
      </nav>
    </>
  );
};

export default navbar;
