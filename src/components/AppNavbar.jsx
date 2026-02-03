import { Navbar, Container, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

export default function AppNavbar() {
  return (
    <Navbar expand="lg" fixed="top" className="wedding-navbar">
      <Container>
        <Navbar.Brand className="brand-logo">
          Wedding<span>Invite</span> 💖
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <NavLink to="/" className="nav-link">Home</NavLink>
            <NavLink to="/our-story" className="nav-link">Our Story</NavLink>
            <NavLink to="/events" className="nav-link">Events</NavLink>
            <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
            {/* <NavLink to="/rsvp" className="nav-link rsvp-btn">RSVP</NavLink>/ */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
