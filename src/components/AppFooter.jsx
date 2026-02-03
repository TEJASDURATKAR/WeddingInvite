import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

export default function AppFooter() {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="footer-top">
          {/* Brand */}
          <Col md={4} className="footer-brand">
            <h3>
              Wedding<span>Invite</span> 💖
            </h3>
            <p>
              A beautiful beginning of forever.  
              Thank you for being part of our special journey.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="footer-links">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/our-story">Our Story</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/rsvp">RSVP</Link></li>
            </ul>
          </Col>

          {/* Wedding Info */}
          <Col md={4} className="footer-info">
            <h5>Wedding Details</h5>
            <p>📅 14 February 2026</p>
            <p>📍 Wedding Venue, City</p>
            <p>💌 With love, Uday & Monika</p>
          </Col>
        </Row>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © 2026 WeddingInvite | Designed with ❤️ by GoSocial Flow
          </p>
        </div>
      </Container>
    </footer>
  );
}
