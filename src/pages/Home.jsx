import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  return (
    <>
     {/* HERO SECTION */}
<section className="hero-section">
  <div className="hero-bg">
    <img
      src="https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac"
      alt="Wedding"
    />
  </div>

  <Container className="hero-content">
    <h1 className="hero-title">Uday ❤️ Monika</h1>
    <p className="hero-subtitle">We are getting married</p>
    <p className="hero-date">14 February 2026</p>
  </Container>
</section>


      {/* WELCOME SECTION */}
      <section className="welcome-section">
        <Container>
          <h2 className="section-title fade-up">You’re Invited 💌</h2>
          <p className="welcome-text fade-up delay-1">
            With immense joy and love, we invite you to celebrate the beginning
            of our forever. Your presence will make our special day even more
            meaningful.
          </p>
        </Container>
      </section>

      {/* COUPLE SECTION */}
      <section className="couple-section">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h3 className="couple-name slide-left">Uday</h3>
              <p className="couple-text fade-up delay-1">
                Calm, caring, and full of dreams — ready to start a beautiful
                journey.
              </p>
            </Col>
            <Col md={6}>
              <h3 className="couple-name slide-right">Monika</h3>
              <p className="couple-text fade-up delay-1">
                Graceful, loving, and joyful — the heart of this story.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="events-preview">
        <Container>
          <h2 className="section-title">Wedding Events</h2>
          <Row>
            {["Haldi", "Sangeet", "Wedding", "Reception"].map((event) => (
              <Col md={3} sm={6} key={event}>
                <Card className="event-card zoom-in">
                  <Card.Body>
                    <Card.Title>{event}</Card.Title>
                    <Card.Text>
                      Date & Time <br /> Venue Details
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <Container>
          <h2 className="cta-title fade-up">Will You Join Us? 💖</h2>
          <p className="cta-text fade-up delay-1">
            Please let us know if you’ll be celebrating with us.
          </p>
          {/* <Button as={Link} to="/rsvp" className="cta-btn">
            RSVP Now
          </Button> */}
        </Container>
      </section>
    </>
  );
}
