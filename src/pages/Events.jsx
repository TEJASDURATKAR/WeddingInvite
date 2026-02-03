import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  FaHeart,
  FaMusic,
  FaRing,
  FaGlassCheers
} from "react-icons/fa";
import "../styles/Events.css";

const events = [
  {
    name: "Haldi",
    icon: <FaHeart />,
    highlight: false
  },
  {
    name: "Sangeet",
    icon: <FaMusic />,
    highlight: false
  },
  {
    name: "Wedding",
    icon: <FaRing />,
    highlight: true
  },
  {
    name: "Reception",
    icon: <FaGlassCheers />,
    highlight: false
  }
];

export default function Events() {
  return (
    <Container fluid className="events-section">
      <Container>
        <h2 className="section-title fade-up">Wedding Events</h2>

        <Row className="g-4">
          {events.map((event, index) => (
            <Col md={3} sm={6} key={event.name}>
              <Card
                className={`event-card zoom-in delay-${index + 1} ${
                  event.highlight ? "highlight-event" : ""
                }`}
              >
                <Card.Body>
                  <div className="event-icon">{event.icon}</div>

                  <Card.Title>{event.name}</Card.Title>

                  <Card.Text>
                    <span>Date & Time</span>
                    <br />
                    Venue Details
                  </Card.Text>

                  <Button variant="outline-light" className="calendar-btn">
                    Add to Calendar
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}
