import { Container, Row, Col } from "react-bootstrap";
import "../styles/OurStory.css";

export default function OurStory() {
  return (
    <section className="ourstory-section">
      <Container>
        <h2 className="section-title fade-up">Our Story</h2>

        <Row className="story-row">
          <Col md={6} className="story-box slide-left">
            <h3>How We Met 💕</h3>
            <p>
              It all started with a simple hello that slowly turned into endless
              conversations. What began as a coincidence soon became destiny.
            </p>
          </Col>

          <Col md={6} className="story-box slide-right">
            <h3>Our Journey ✨</h3>
            <p>
              From laughter-filled days to standing strong through challenges,
              every moment brought us closer, making our bond unbreakable.
            </p>
          </Col>
        </Row>

        <Row className="story-row">
          <Col md={6} className="story-box slide-left">
            <h3>The Proposal 💍</h3>
            <p>
              With hearts full of love and eyes full of dreams, the question was
              asked — and the answer was forever.
            </p>
          </Col>

          <Col md={6} className="story-box slide-right">
            <h3>Forever Begins ❤️</h3>
            <p>
              Today, we invite you to be part of our beautiful beginning as we
              step into a lifetime of love, together.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
