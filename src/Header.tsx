import { Nav, NavDropdown, Navbar, Container } from "react-bootstrap";
import "./Header.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [expanded, setExpanded] = useState<boolean>(false);

  const toggleNavbar = () => setExpanded(!expanded);
  const closeNavbar = () => setExpanded(false);

  return (
    <Navbar
      expand="lg"
      className="header-navbar"
      data-bs-theme="dark"
      expanded={expanded}
      fixed="top"
    >
      {/* Animated accent line at top */}
      <div className="header-accent-line" />

      <Container fluid className="header-container">
        <Navbar.Brand className="header-brand">
          <Link to="/start" className="brand-link" onClick={closeNavbar}>
            <span className="brand-text">PSA</span>
            <span className="brand-dot">.</span>
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle
          onClick={toggleNavbar}
          className="header-toggler"
          aria-controls="main-nav"
        >
          <div className={`hamburger ${expanded ? "active" : ""}`}>
            <span />
            <span />
            <span />
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            <Nav.Link
              href="/start"
              className="nav-item-custom"
              onClick={closeNavbar}
            >
              Übersicht
            </Nav.Link>

            <Nav.Link
              href="/ueber-uns"
              className="nav-item-custom"
              onClick={closeNavbar}
            >
              Das Büro
            </Nav.Link>

            <Nav.Link
              href="/novivu"
              className="nav-item-custom"
              onClick={closeNavbar}
            >
              Projektentwicklung
            </Nav.Link>

            <Nav.Link
              href="/sanierung"
              className="nav-item-custom"
              onClick={closeNavbar}
            >
              Sanierung
            </Nav.Link>

            <NavDropdown
              title="Architektur"
              id="dropdown-architektur"
              className="nav-item-custom nav-dropdown-custom"
            >
              <NavDropdown.Item href="/plattformbauweise" onClick={closeNavbar}>
                Plattform Bauweise
              </NavDropdown.Item>
              <NavDropdown.Item
                href="/elementiertebauweise"
                onClick={closeNavbar}
              >
                Elementierte Bauweise
              </NavDropdown.Item>
              <NavDropdown.Item href="/modularebauweise" onClick={closeNavbar}>
                Modulare Bauweise
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link
              href="/moebel"
              className="nav-item-custom"
              onClick={closeNavbar}
            >
              Möbel
            </Nav.Link>

            <NavDropdown
              title="Sonstiges"
              id="dropdown-sonstiges"
              className="nav-item-custom nav-dropdown-custom header-hidden"
            >
              <NavDropdown.Item href="/start" onClick={closeNavbar}>
                Kooperierende Unternehmen
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link
              href="/kontakt"
              className="nav-item-custom nav-cta"
              onClick={closeNavbar}
            >
              Kontakt
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;