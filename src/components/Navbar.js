import { useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      {/* =================================================== */}
      <nav
        className="navbar navbar-expand-lg navbar-dark py-2 sticky-top"
        style={{
          fontFamily: "Roboto",
          boxShadow: "1px 1px 2px",
          backgroundColor: "#002037e5",
        }}
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand d-block"
            to="/"
            style={{ color: "#ffff", fontSize: "18px" }}
          >
            <img
              src="logo.png"
              alt=""
              srcSet=""
              style={{ width: "35px", marginRight: "10px" }}
            />{" "}
            Dubai Properties
          </Link>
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
              className="navbar-toggler-icon"
              style={{ height: "20px", width: "25px" }}
            ></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link text-light"
                  aria-current="page"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-light"
                  aria-current="page"
                  to="/members"
                >
                  Members
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-light"
                  aria-current="page"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-light"
                  aria-current="page"
                  to="/deposits"
                >
                  Deposits
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-light"
                  aria-current="page"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* =================================================== */}

      {useEffect(() => {
        const navLinks = document.querySelectorAll(".nav-link");
        const navbarCollapse = document.querySelector(".navbar-collapse");

        navLinks.forEach((link) => {
          link.addEventListener("click", () => {
            if (navbarCollapse.classList.contains("show")) {
              new window.bootstrap.Collapse(navbarCollapse).toggle();
            }
          });
        });
      }, [])}

      {/* <div className="text-center">
        {" "}
        <ul className="navbar-nav d-flex flex-row">
          <li className="nav-item mx-2">
            <Link className="nav-link" aria-current="page" to="/">
              Home
            </Link>
          </li>
          <li className="nav-item mx-2">
            <Link className="nav-link " to="/members">
              Members
            </Link>
          </li>
          <li className="nav-item mx-2">
            <Link className="nav-link" to="/about">
              About
            </Link>
          </li>
        </ul>
      </div> */}
    </>
  );
}

export default Navbar;
