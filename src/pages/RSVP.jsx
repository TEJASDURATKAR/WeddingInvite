import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "../styles/RSVP.css";

export default function RSVP() {
  return (
    <section className="rsvp-section">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="rsvp-card">
              <h2 className="rsvp-title">RSVP</h2>
              <p className="rsvp-subtitle">
                We can’t wait to celebrate with you 💖  
                Please let us know if you’ll be joining us.
              </p>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Control type="text" placeholder="Your Full Name" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control type="email" placeholder="Email Address" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control type="number" placeholder="Number of Guests" />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Select>
                    <option>Will you attend?</option>
                    <option value="yes">Yes, I’ll be there 🎉</option>
                    <option value="no">Sorry, can’t make it 😔</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Any message for the couple 💌"
                  />
                </Form.Group>

                <Button className="rsvp-btn" type="submit">
                  Send RSVP 💖
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
