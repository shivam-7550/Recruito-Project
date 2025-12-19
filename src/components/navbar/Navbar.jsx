import { useState } from "react";
import { Nav, Navbar } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "./Navbar.css";

function CustomNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation(); // Get current route

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const getLinkClass = (path) =>
    location.pathname === path
      ? "text-white" // Active style
      : " font-small"; // Inactive style

  return (
    <Navbar className="custom-navbars" expand="lg">
      <Navbar.Brand href="/">
        <div className="ten">
          <span>
            <u>RECRUITO</u>
          </span>
        </div>
      </Navbar.Brand>

      {/* Toggle Button */}
      <Navbar.Toggle
        aria-controls="navbar-nav"
        className={`bg-black text-white p-2 z-40 border-none ${
          menuOpen ? "toggle-cross" : ""
        }`}
        onClick={toggleMenu}
      >
        <svg
          className="w-6 h-6 text-white z-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d={
              menuOpen
                ? "M6 18L18 6M6 6l12 12" // Cross icon
                : "M4 6h16M4 12h16m-7 6h7" // Hamburger icon
            }
          />
        </svg>
      </Navbar.Toggle>

      {!menuOpen && (
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto text-right">
            <Nav.Link
              href="/"
              className={`${getLinkClass(
                "/"
              )} no-underline hover:no-underline focus:no-underline`}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="/about"
              className={`${getLinkClass(
                "/about"
              )} no-underline hover:no-underline focus:no-underline`}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="/contact"
              className={`waitlist ${getLinkClass("/contact")}`}
            >
              Join Waitlist
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      )}

      {/* Fullscreen Dropdown for Mobile */}
      {menuOpen && (
        <div className="fullscreen-dropdown">
          <Nav className="d-flex flex-column align-items-center justify-content-center">
            <Nav.Link
              href="/"
              onClick={closeMenu}
              className={`fullscreen-item ${getLinkClass("/")}`}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="/about"
              onClick={closeMenu}
              className={`fullscreen-item ${getLinkClass("/about")}`}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="/contact"
              onClick={closeMenu}
              className={`fullscreen-item waitlist ${getLinkClass("/contact")}`}
            >
              Join Waitlist
            </Nav.Link>
          </Nav>
        </div>
      )}
    </Navbar>
  );
}

export default CustomNavbar;
